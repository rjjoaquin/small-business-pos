import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-headline-small">Not found</h1>
      <Link href="/sell" className="button button-text mt-4 -ml-3">
        Back to the register
      </Link>
    </main>
  );
}
