import { CheckoutForm } from "@/components/checkout-form";

export const metadata = {
  title: "Checkout | Sambal Hijau Restaurant",
  description: "Complete your order from Sambal Hijau Restaurant.",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">Checkout</h1>
      <p className="mt-2 text-muted-foreground">
        Review your order and complete your details.
      </p>
      <div className="mt-10">
        <CheckoutForm />
      </div>
    </div>
  );
}
