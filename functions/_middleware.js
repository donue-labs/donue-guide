// Check the asset response first so existing pages and files keep working.
export async function onRequest({ request, next }) {
  const response = await next();
  const url = new URL(request.url);

  if (response.status === 404 && url.pathname !== "/") {
    return new Response(null, {
      status: 302,
      headers: { Location: "/", "Cache-Control": "no-store" },
    });
  }

  return response;
}
