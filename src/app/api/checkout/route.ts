import { saveManagedContent, getManagedContent } from "@/lib/cms-server";
import { type ManagedStoreOrder } from "@/lib/cms-types";
import { checkoutSchema, type CheckoutInput } from "@/lib/schemas";
import { isStripeConfigured } from "@/lib/stripe";

function buildOrder(payload: CheckoutInput): ManagedStoreOrder {
  const items = Array.from(
    payload.items.reduce((map, item) => {
      const existing = map.get(item.id);

      if (existing) {
        existing.quantity += 1;
        return map;
      }

      map.set(item.id, {
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
      });
      return map;
    }, new Map<string, ManagedStoreOrder["items"][number]>()),
  ).map(([, item]) => item);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = payload.shipping?.fee ?? 0;

  return {
    createdAt: new Date().toISOString(),
    customer: {
      email: payload.customer?.email ?? "",
      name: payload.customer?.name ?? "",
      phone: payload.customer?.phone ?? "",
    },
    id: `order-${Date.now()}`,
    items,
    notes: "",
    shipping: {
      address: payload.shipping?.address,
      fee: shippingFee,
      method: payload.shipping?.method ?? "pickup",
    },
    status: "pending",
    subtotal,
    total: subtotal + shippingFee,
  };
}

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

    const content = await getManagedContent();
    const order = buildOrder(result.data);
    content.storeOrders.unshift(order);
    await saveManagedContent(content);

    if (!isStripeConfigured()) {
      return Response.json(
        {
          message:
            "تم استلام الطلب وتسجيله في لوحة التحكم. تفعيل الدفع الإلكتروني يحتاج فقط مفاتيح البيئة.",
          url: null,
        },
      );
    }

    return Response.json({
      message: "تم إنشاء الطلب وحفظه. اربط الجلسة الحية مع Stripe لإكمال الدفع الفعلي.",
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
