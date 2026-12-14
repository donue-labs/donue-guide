import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();

  // Production requests are handled by Cloudflare Pages Functions instead.
  if (import.meta.env.DEV && response.status === 404 && context.url.pathname !== "/") {
    return new Response(null, {
      status: 302,
      headers: { Location: "/", "Cache-Control": "no-store" },
    });
  }

  return response;
});
