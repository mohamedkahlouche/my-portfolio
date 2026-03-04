/* ============================================
   CUSTOM NOT-FOUND PAGE
   ============================================ */

import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
            <h1 className="text-7xl font-extrabold gradient-text">404</h1>
            <p className="mt-4 text-lg text-surface-100/50">
                Oops! The page you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
                href="/"
                className="mt-8 inline-flex items-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-primary-500"
            >
                Go Home
            </Link>
        </div>
    );
}
