import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "ObraControl",
  description: "Control económico y seguimiento de obras para constructora pyme",
};

const nav = [
  { href: "/", label: "Dashboard" },
  { href: "/obras", label: "Obras" },
  { href: "/clientes", label: "Clientes" },
  { href: "/config", label: "Config" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <StoreProvider>
          <div className="min-h-screen md:flex">
          <aside className="hidden w-64 border-r border-slate-800 bg-slate-950 p-6 md:block">
            <h1 className="text-2xl font-bold">ObraControl</h1>
            <p className="mt-1 text-sm text-slate-400">MVP constructora pyme</p>
            <nav className="mt-8 space-y-2">
              {nav.map((item) => (
                <Link key={item.href} className="block rounded-xl px-4 py-3 text-slate-300 hover:bg-slate-900 hover:text-white" href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="flex-1 pb-20 md:pb-0">{children}</main>
          <nav className="fixed bottom-0 left-0 right-0 grid grid-cols-4 border-t border-slate-800 bg-slate-950 md:hidden">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="px-2 py-3 text-center text-xs text-slate-300">
                {item.label}
              </Link>
            ))}
          </nav>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
