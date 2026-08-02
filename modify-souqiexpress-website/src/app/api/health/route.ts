export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    ok: true,
    message: "SouqiExpress API is running",
    platform: "Firebase",
    timestamp: new Date().toISOString(),
  });
}
