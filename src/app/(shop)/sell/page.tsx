import Link from "next/link";
import { Register } from "@/components/register";
import { listProductsForStaff } from "@/lib/queries";

export default async function SellPage() {
  const products = await listProductsForStaff();
  return (
    <div>
      {products.length === 0 ? (
        <p className="mb-4 text-body-large text-on-surface-variant">
          No products yet.{" "}
          <Link href="/inventory" className="font-medium text-primary">
            Add inventory
          </Link>
          .
        </p>
      ) : null}
      <Register products={products} />
    </div>
  );
}
