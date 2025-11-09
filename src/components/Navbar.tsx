import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "/service" },
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about-team" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const hamburgerIcon = "/assets/Hamburger.png";
  const closeIcon = "/assets/cross.png";

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-end px-4 sm:px-6 lg:px-8">
        <a href="" className="flex items-center gap-2"></a>

        {isOpen && (
          <nav className="hidden items-center mr-16 gap-7 text-[15px] text-[#273852] lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="transition hover:text-[#0d1a32]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={closeMenu}
              className="inline-flex items-center gap-2 rounded-full bg-[#f9682f] px-5 py-2 text-sm font-semibold text-[#fdf7f1] shadow-[0_10px_30px_rgba(249,104,47,0.25)] transition hover:bg-[#e65a24]"
            >
              Let's Talk
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(253,247,241,0.15)]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  strokeWidth="1.6"
                  stroke="currentColor"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 7l8.553 4.721a1 1 0 0 0 .894 0L21 7m-18 0v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7m-18 0 9-5 9 5"
                  />
                </svg>
              </span>
            </a>
          </nav>
        )}

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="relative z-50 inline-flex h-12 w-12 items-center justify-center rounded-full text-[#0d1a32] shadow-sm transition"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <img
            src={isOpen ? closeIcon : hamburgerIcon}
            alt={isOpen ? "Close navigation" : "Open navigation"}
            className="h-7 w-auto object-contain"
            draggable={false}
            onError={() => {
              console.error(
                "Failed to load icon:",
                isOpen ? closeIcon : hamburgerIcon
              );
            }}
          />
        </button>
      </div>

      {isOpen ? (
        <div className="lg:hidden">
          <nav className="fixed inset-0 z-30 grid bg-[rgba(255,247,239,0.98)] px-6 py-12 backdrop-blur">
            <div className="mt-12 flex flex-col gap-8 text-2xl font-medium text-[#0d1a32]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="hover:text-[#f9682f]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/contact"
                onClick={closeMenu}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#f9682f] px-6 py-3 text-lg font-semibold text-[#fdf7f1] shadow-[0_14px_34px_rgba(249,104,47,0.25)]"
              >
                Let's Talk
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(253,247,241,0.15)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                    stroke="currentColor"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 7l8.553 4.721a1 1 0 0 0 .894 0L21 7m-18 0v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7m-18 0 9-5 9 5"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
