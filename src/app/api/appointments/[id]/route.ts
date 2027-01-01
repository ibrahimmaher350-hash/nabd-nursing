export function GET() { return Response.json({ error: "Gone" }, { status: 410 }); }
export const POST = GET;
export const PUT = GET;
export const PATCH = GET;
export const DELETE = GET;
