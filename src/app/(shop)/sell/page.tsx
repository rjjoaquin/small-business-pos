import Link from "next/link";
import { Register } from "@/components/register";
import { listProductsForStaff } from "@/lib/queries";

export default async function SellPage() {
  const products = await listProductsForStaff();
  return (
    <div>
      {products.length === 0 ? (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <p className="text-body-large text-on-surface-variant">No products yet.</p>
          <Link href="/inventory" className="button button-text">
            Add inventory
          </Link>
        </div>
      ) : null}
      <Register products={products} />
    </div>
  );
}
