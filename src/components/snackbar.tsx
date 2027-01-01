import { CloseIcon } from "@/components/icons";

export type Notice = { text: string; id: number };

export function Snackbar({ notice, onDismiss }: { notice: Notice | null; onDismiss?: () => void }) {
  return (
    <div role="status" className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center px-4">
      {notice ? (
        <div key={notice.id} className="snackbar pointer-events-auto">
          <p className="py-2.5">{notice.text}</p>
          {onDismiss ? (
            <button
              type="button"
              aria-label="Dismiss"
              onClick={onDismiss}
              className="icon-button snackbar-close"
            >
              <CloseIcon />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
