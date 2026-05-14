import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

const links = [
  { label: "Skincare", href: "#", active: true },
  { label: "Sets", href: "#" },
  { label: "Editorial", href: "#" },
  { label: "Journal", href: "#" },
];

function CartIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <path d="M6.5 8.5h11l-1 9h-9z" />
      <path d="M9 8.5a3 3 0 0 1 6 0" />
    </svg>
  );
}

export function Navbar() {
  return (
    <header className="w-full bg-[#f7f6f2] px-2 sm:px-3 lg:px-4">
      
        <nav className="flex items-center border-b border-[#d1cdc5] justify-between gap-4 py-10 relative px-14 md:grid-cols-[1fr_auto_1fr]">
          <ul className="flex flex-wrap relative left-1/3 items-center gap-12 text-lg font-semibold uppercase tracking-[0.22em] text-[#66716b]">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={[
                    "transition-colors hover:text-[#10261d] hover:underline relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-current after:transition-all hover:after:w-full",
                    link.active ? "text-[#10261d]" : "",
                  ].join(" ")} 
                >
                  <span className="relative inline-block pb-1">
                    {link.label}
                    {link.active ? (
                      <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#10261d]" />
                    ) : null}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* <Link
            href="#"
            aria-label="KARA home"
            className="justify-self-start md:justify-self-center"
          >
            <span className="font-serif text-[2.25rem] leading-none tracking-[0.28em] text-[#10261d] md:text-[2.9rem]">
              KARA
            </span>
          </Link> */}
          <Image
            src="/images/logos/karalogo.png"
            alt="Hero image"
            width={285}
            height={142}
            className="absolute left-4 transform "
          />

          <div className="flex items-center justify-start md:justify-end">
            <button
              type="button"
              aria-label="Shopping cart"
              className="text-[#10261d] transition-colors hover:text-[#243d32]"
            >
              <ShoppingBag size={36} />
            </button>
          </div>
        </nav>
    </header>
  );
}