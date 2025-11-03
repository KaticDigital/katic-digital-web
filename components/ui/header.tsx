"use client";

import Link from "next/link";
import Logo from "./logo";

export default function Header() {
  return (
    <header className="z-30 mt-2 w-full md:mt-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl bg-gray-900/90 px-3 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] after:absolute after:inset-0 after:-z-10 after:backdrop-blur-xs">
          
          {/* Site branding */}
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

{/* Main navigation */}
<nav className="hidden md:flex flex-1 justify-center">
  <ul className="flex items-center gap-3 text-sm font-medium">
    {[
      { name: "Home", href: "/" },
      { name: "Services", href: "#services" },
      { name: "About", href: "#about" },
      { name: "Our Team", href: "#team" },
      { name: "Get Your Free AI Audit", href: "#contact", highlight: true },
    ].map((item) => (
      <li key={item.name}>
        <Link
          href={item.href}
          className={`btn-sm px-4 py-[5px] rounded-lg transition-all duration-300 ease-in-out transform 
            ${
              item.highlight
                ? // Purple "Contact Us" button with glow on hover
                  "bg-gradient-to-t from-indigo-600 to-indigo-500 text-white shadow-md hover:shadow-lg hover:scale-[1.05] hover:from-indigo-500 hover:to-indigo-400"
                : // Regular gray buttons with subtle darkening on hover
                  "relative bg-gradient-to-b from-gray-800 to-gray-800/60 text-gray-300 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] hover:brightness-125 hover:text-white"
            }`}
        >
          {item.name}
        </Link>
      </li>
    ))}
  </ul>
</nav>
        </div>
      </div>
    </header>
  );
}
