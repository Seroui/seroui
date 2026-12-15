import { CAMELRUN_BASE_URL, runCamelRunSmoke } from "../../_lib/camelrun";

export async function POST() {
  if (process.env.NODE_ENV === "production") {
    return Response.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  try {
    const result = await runCamelRunSmoke();
    return Response.json({ ok: true, baseURL: CAMELRUN_BASE_URL, ...result });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "camelRun check failed.";
    const status = message.includes("CAMELRUN_API_KEY") ? 503 : 502;
    return Response.json({ ok: false, error: message }, { status });
  }
}