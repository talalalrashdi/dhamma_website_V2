import { checkoutSchema } from "@/lib/schemas";
import { isStripeConfigured } from "@/lib/stripe";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const result = checkoutSchema.safeParse(payload);

    if (!result.success) {
      return Response.json(
        {
          message: "Invalid checkout payload.",
        },
        { status: 400 },
      );
    }

    if (!isStripeConfigured()) {
      return Response.json(
        {
          message:
            "Stripe checkout is scaffolded and only needs environment keys to go live.",
          url: null,
        },
        { status: 501 },
      );
    }

    return Response.json({
      message: "Stripe keys are configured. Replace this stub with live session creation.",
      url: null,
    });
  } catch {
    return Response.json(
      {
        message: "Unable to start checkout.",
      },
      { status: 500 },
    );
  }
}
