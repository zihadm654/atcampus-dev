import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="font-bold font-display text-6xl">404</h1>
      <Image
        alt="404"
        className="pointer-events-none -my-8"
        height={400}
        src="/_static/illustrations/call-waiting.svg"
        width={400}
      />
      <p className="font-medium text-2xl">
        Page not found. Back to{" "}
        <Link
          className="text-gray-600 underline underline-offset-4 transition-colors hover:text-black"
          href="/help"
        >
          Help Center
        </Link>
        .
      </p>
    </div>
  );
}
