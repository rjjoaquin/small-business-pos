import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/print-button";
import { formatCents, formatTimestamp } from "@/lib/money";
import { saleForStaff, storeName } from "@/lib/queries";

export default async function ReceiptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const sale = await saleForStaff(Number(id));
  if (!sale) notFound();

  return (
    <article className="card-outlined mx-auto max-w-md p-6">
      <header>
        <h1 className="text-headline-small">{storeName()}</h1>
        <p className="mt-1 text-body-medium text-on-surface-variant">
          {formatTimestamp(sale.createdAt)} · #{sale.id}
        </p>
      </header>
      <table className="mt-6 w-full text-left">
        <tbody>
          {sale.items.map((item, index) => (
            <tr key={`${item.name}-${index}`} className="border-t border-outline-variant">
              <td className="py-3">
                <div className="text-body-large">{item.name}</div>
                <div className="text-body-medium text-on-surface-variant">
                  {item.qty} × {formatCents(item.unitPriceCents)}
                </div>
              </td>
              <td className="py-3 text-right text-body-large">{formatCents(item.lineCents)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-outline-variant">
            <th className="py-3 text-left text-title-medium">Total</th>
            <td className="py-3 text-right text-title-medium">{formatCents(sale.totalCents)}</td>
          </tr>
        </tfoot>
      </table>
      <div className="no-print mt-6 flex gap-3">
        <PrintButton />
        <Link href="/sell" className="button button-outlined">
          New sale
        </Link>
      </div>
    </article>
  );
}
