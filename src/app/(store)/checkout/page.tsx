import { redirect } from "next/navigation";
import { getSession } from "@/features/auth/session";
import { CheckoutForm } from "@/components/store/CheckoutForm";
import { CheckoutSummary } from "@/components/store/CheckoutSummary";

export default async function CheckoutPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/checkout");
  return <div className="container"><div className="page-top"><span className="eyebrow">ALMOST YOURS</span><h1>Checkout</h1><p>Complete your details and we’ll take care of the rest.</p></div><div className="checkout-layout"><CheckoutForm initialName={session.name} initialEmail={session.email}/><CheckoutSummary/></div></div>;
}
