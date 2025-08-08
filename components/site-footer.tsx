import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 mt-16">
      <div className="container py-8 text-sm text-gray-600 dark:text-gray-400 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} NextGenDev. All rights reserved.</p>
        <nav className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-gray-900 dark:hover:text-white">Privacy</Link>
          <Link href="/terms" className="hover:text-gray-900 dark:hover:text-white">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}