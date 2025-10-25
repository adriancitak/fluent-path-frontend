"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isLoggedIn = false; // Replace with your auth logic

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-blue-700">
          Fluent<span className="text-slate-900">Path</span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-700"
          >
            Home
          </Link>
          <Link
            href="/study"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-700"
          >
            Start Studying
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-700"
          >
            Blog
          </Link>

          {isLoggedIn ? (
            <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700">
              Log Out
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 md:hidden"
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 bg-slate-700 transition ${
                menuOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-slate-700 transition ${
                menuOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white/95 px-6 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            <Link href="/" className="text-slate-700 hover:text-blue-700">
              Home
            </Link>
            <Link href="/study" className="text-slate-700 hover:text-blue-700">
              Start Studying
            </Link>
            <Link href="/stats" className="text-slate-700 hover:text-blue-700">
              Stats
            </Link>
            <Link href="/blog" className="text-slate-700 hover:text-blue-700">
              Blog
            </Link>

            {isLoggedIn ? (
              <button className="mt-3 rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:border-blue-300 hover:text-blue-700">
                Log Out
              </button>
            ) : (
              <Link
                href="/login"
                className="mt-3 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
