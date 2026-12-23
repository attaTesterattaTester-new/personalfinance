import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="kicker">Error 404</p>
      <h1 className="mt-3 text-4xl">We couldn't find that page</h1>
      <p className="mt-4">It may have moved. <Link href="/" className="link">Go home</Link> or <Link href="/search" className="link">search the site</Link>.</p>
    </div>
  );
}
