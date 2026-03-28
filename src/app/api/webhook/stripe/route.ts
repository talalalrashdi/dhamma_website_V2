export async function POST() {
  return Response.json(
    {
      message:
        "Stripe webhook endpoint placeholder. Add signature verification and event handling once live keys are available.",
    },
    { status: 501 },
  );
}
