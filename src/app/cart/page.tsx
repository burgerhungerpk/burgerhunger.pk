import type { Metadata } from "next";
import { CartPage } from "@/components/cart/CartPage";
import { buildPageMetadata, pageDescriptions } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Your Cart | Burger Hunger",
  description: pageDescriptions.cart,
  path: "/cart",
  index: false,
});

export default function CartRoutePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <main className="flex-1">
        <CartPage />
      </main>
    </div>
  );
}
