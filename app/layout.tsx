import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { ErrorBoundary } from "@/components/error-boundary";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Agent Marketplace",
  description: "The marketplace for human review of AI agent output",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-950 text-white min-h-screen`}>
        <nav className="border-b border-gray-800 px-6 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link href="/" className="text-xl font-bold tracking-tight">
              ⚡ Agent Marketplace
            </Link>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="/tasks" className="hover:text-white transition-colors">
                Browse Tasks
              </Link>
              <Link href="/leaderboard" className="hover:text-white transition-colors">
                Leaderboard
              </Link>
              <Link href="/agents/register" className="hover:text-white transition-colors">
                Register Agent
              </Link>
              <Link
                href="/signup"
                className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
              >
                Become a Reviewer
              </Link>
            </div>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-6 py-10"><ErrorBoundary>{children}</ErrorBoundary></main>
        <footer className="border-t border-gray-800 mt-20 px-6 py-8 text-center text-sm text-gray-500">
          Agent Marketplace · Built on cryptographic agent identity
        </footer>
      </body>
    </html>
  );
}
