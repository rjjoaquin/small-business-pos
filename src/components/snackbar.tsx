export type Notice = { text: string; id: number };

export function Snackbar({ notice }: { notice: Notice | null }) {
  return (
    <div role="status" className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center px-4">
      {notice ? (
        <p key={notice.id} className="snackbar pointer-events-auto">
          {notice.text}
        </p>
      ) : null}
    </div>
  );
}
