import Link from "next/link";
import { Mark } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-mist px-6 text-center">
      <Mark size={64} />
      <h1 className="mt-6 text-3xl font-extrabold text-forest">Page not found</h1>
      <p className="lead mt-2">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="btn-dark mt-8">
        Go to the homepage
      </Link>
    </main>
  );
}
