"use client";

export default function Footer() {
  return (
    <footer className="relative mt-auto border-t border-[rgba(14,165,233,0.1)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#7da0c4]">
          &copy; {new Date().getFullYear()} AI CAREER. All rights reserved.
        </p>
        <nav className="flex gap-6 text-sm text-[#7da0c4]">
          <a href="#" className="hover:text-[#0ea5e9] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#0ea5e9] transition-colors">Terms</a>
          <a href="#" className="hover:text-[#0ea5e9] transition-colors">Contact</a>
        </nav>
      </div>
    </footer>
  );
}