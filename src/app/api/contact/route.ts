import { contactSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const result = contactSchema.safeParse(payload);

    if (!result.success) {
      return Response.json(
        {
          message: "Please provide a valid name, email, and message.",
        },
        { status: 400 },
      );
    }

    return Response.json({
      message: "Your message has been received. We will be in touch shortly.",
      ok: true,
      recipient: process.env.CONTACT_EMAIL ?? "hi@dhamma.om",
    });
  } catch {
    return Response.json(
      {
        message: "Unable to process the request.",
      },
      { status: 500 },
    );
  }
}
