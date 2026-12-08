import { Header } from "@/components/header";
import { todayForStaff } from "@/lib/queries";
import { storeName } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const summary = await todayForStaff();
  return (
    <div className="min-h-full">
      <Header storeName={storeName()} totalCents={summary.totalCents} saleCount={summary.count} />
      <div className="mx-auto w-full max-w-6xl px-4 py-4 medium:px-6">{children}</div>
    </div>
  );
}
