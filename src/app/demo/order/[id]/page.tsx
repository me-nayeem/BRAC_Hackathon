import OrderView from "@/components/OrderView";
import { ORDERS } from "@/lib/data";

export function generateStaticParams() {
  return ORDERS.map((o) => ({ id: o.id }));
}

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderView id={id} />;
}
