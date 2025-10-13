/// <reference types="vite/client" />
import { Hono } from 'hono';
import type { Handler } from 'hono/types';
import updatedFetch from '../src/__create/fetch';

const API_BASENAME = '/api';
let api = new Hono();
if (typeof globalThis.fetch !== 'undefined') {
  // `fetch` may be read-only in some TypeScript lib typings — use any to assign safely
  (globalThis as any).fetch = updatedFetch;
}

// Helper function to transform file path to Hono route path
function getHonoPath(routeFile: string): { name: string; pattern: string }[] {
  // Example routeFile: ../src/app/api/users/[id]/route.js
  const relativePath = routeFile.replace('../src/app/api', '');
  const parts = relativePath.split('/').filter(Boolean);
  const routeParts = parts.slice(0, -1); // Remove 'route.js'
  if (routeParts.length === 0) {
    return [{ name: 'root', pattern: '' }];
  }
  const transformedParts = routeParts.map((segment) => {
    const match = segment.match(/^\[(\.{3})?([^\]]+)\]$/);
    if (match) {
      const [_, dots, param] = match;
      return dots === '...'
        ? { name: param, pattern: `:${param}{.+}` }
        : { name: param, pattern: `:${param}` };
    }
    return { name: segment, pattern: segment };
  });
  return transformedParts;
}

// Import and register all routes
async function registerRoutes() {
  // Use Vite's glob import to discover routes at build time
  const routeModules = import.meta.glob('../src/app/api/**/route.js');

  // Reset routes by recreating the Hono instance so we don't accumulate handlers on reload
  api = new Hono();

  const routeFiles = Object.keys(routeModules).sort((a, b) => b.length - a.length);

  for (const routeFile of routeFiles) {
    try {
      const routeModule = routeModules[routeFile] as () => Promise<Record<string, any>>;
      // Eagerly load the module to inspect its exports (e.g., GET, POST)
      const route = await routeModule();

      const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];
      for (const method of methods) {
        try {
          if (typeof route[method] === 'function') {
  const parts = getHonoPath(routeFile);
  const honoPath = `/${parts.map(({ pattern }) => pattern).join('/')}`;
  const handler: Handler = async (c) => {
    const params = c.req.param();
    if (import.meta.env.DEV) {
      const updatedRoute = await import(
        /* @vite-ignore */ `${routeFile}?t=${Date.now()}`
      );
      return await updatedRoute[method](c.req.raw, { params });
    }
    return await route[method](c.req.raw, { params });
  };

            // Refactor: Use dynamic method invocation instead of a switch statement for better maintainability.
            const methodLowercase = method.toLowerCase() as 'get' | 'post' | 'put' | 'delete' | 'patch';
            if (typeof api[methodLowercase] === 'function') {
              (api[methodLowercase] as (path: string, handler: Handler) => void)(honoPath, handler);
            } else {
              console.warn(`Unsupported method: ${method}`);
            }
          }
        } catch (error) {
          console.error(`Error registering route ${routeFile} for method ${method}:`, error);
        }
      }
    } catch (error) {
      console.error(`Error importing route file ${routeFile}:`, error);
    }
  }
}

// Initial route registration
await registerRoutes();

// Hot reload routes in development
if (import.meta.hot) {
  // This will trigger for changes in this file or any dependencies.
  import.meta.hot.accept(() => {
    registerRoutes().catch((err) => {
      console.error('Error reloading routes:', err);
    });
  });
}

export { api, API_BASENAME };
