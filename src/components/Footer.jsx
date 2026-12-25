import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full bg-[#193f34] text-white px-5 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="min-h-[90px] flex flex-col md:flex-row items-center justify-between gap-5 py-6">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-white font-bold text-lg"
          >
            <span className="text-xl">🐾</span>
            <span>pawfect</span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] text-gray-200">
            <Link
              href="/contact"
              className="hover:text-white transition-colors"
            >
              Contact
            </Link>
            <span>·</span>
            <Link
              href="mailto:hello@pawfect.org"
              className="hover:text-white transition-colors"
            >
              hello@pawfect.org
            </Link>
            <span className="mx-1">|</span>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </Link>
            <span>·</span>
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </Link>
          </div>
        </div>

        <div className="border-t border-white/20 py-3">
          <p className="text-[9px] text-gray-300">
            © 2026 Pawfect. Every pet deserves a loving home.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
