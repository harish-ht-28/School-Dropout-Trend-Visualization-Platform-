import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-gray-200 bg-white h-screen sticky top-16 overflow-y-auto hidden lg:block">
      <nav className="p-4 space-y-1">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">Analysis</h3>
        <Link
          href="/dashboard"
          className="block px-3 py-2 rounded-lg text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 transition"
        >
          Overview
        </Link>
        <Link
          href="#"
          className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
        >
          Demographics
        </Link>
        <Link
          href="#"
          className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
        >
          Risk Factors
        </Link>
        <Link
          href="#"
          className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
        >
          Reports
        </Link>
      </nav>
    </aside>
  );
}
