import { logout } from "@/app/actions";
import { LogoutIcon } from "@/components/icons";
import { NavigationTabs } from "@/components/navigation-tabs";
import { formatCents } from "@/lib/money";

export function Header({
  storeName,
  totalCents,
  saleCount,
}: {
  storeName: string;
  totalCents: number;
  saleCount: number;
}) {
  return (
    <header className="no-print bg-surface">
      <div className="flex h-16 items-center gap-2 pr-1 pl-4 medium:pr-3 medium:pl-6">
        <div className="min-w-0 flex-1">
          <p className="truncate text-title-large">{storeName}</p>
          <p className="truncate text-label-medium text-on-surface-variant">
            Today {formatCents(totalCents)} · {saleCount} {saleCount === 1 ? "sale" : "sales"}
          </p>
        </div>
        <form action={logout}>
          <button type="submit" aria-label="Sign out" title="Sign out" className="icon-button">
            <LogoutIcon />
          </button>
        </form>
      </div>
      <NavigationTabs />
    </header>
  );
}
