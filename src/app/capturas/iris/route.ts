// Captura en vivo de la demo pública de IRIS. Se regenera como mucho una vez por semana.
export const revalidate = 604800;

const SOURCE =
  "https://api.microlink.io/?url=https%3A%2F%2Fwww.irisapp.es%2F&screenshot=true&meta=false&viewport.width=1280&viewport.height=800&waitForTimeout=2500&screenshot.type=jpeg&embed=screenshot.url";

export async function GET() {
  try {
    const res = await fetch(SOURCE, { next: { revalidate: 604800 } });
    if (!res.ok) {
      return new Response("Captura no disponible", { status: 502 });
    }
    const body = await res.arrayBuffer();
    return new Response(body, {
      headers: {
        "Content-Type": res.headers.get("content-type") ?? "image/jpeg",
        "Cache-Control": "public, s-maxage=604800, stale-while-revalidate=86400",
      },
    });
  } catch {
    return new Response("Captura no disponible", { status: 502 });
  }
}
