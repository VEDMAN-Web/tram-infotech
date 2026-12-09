import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <span className="eyebrow">Page not found</span>
        <h1>404</h1>
        <p>This page doesn&apos;t exist or has moved.</p>
        <Link className="btn btn-primary" href="/">
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}
