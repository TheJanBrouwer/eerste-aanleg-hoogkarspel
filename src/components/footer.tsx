import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full pt-16 pb-8 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="text-lg font-headline text-primary">
              Eerste Aanleg Hoogkarspel
            </h2>
            <p className="text-on-surface/60 font-body text-sm leading-relaxed max-w-xs">
              De plek waar traditie en gezelligheid samenkomen. Al decennia lang
              het vertrouwde gezicht in het hart van Hoogkarspel.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary">Navigatie</h3>
            <div className="flex flex-col space-y-3">
              <Link
                href="/"
                className="text-on-surface/60 hover:text-primary transition-colors text-sm"
              >
                Home
              </Link>
              <Link
                href="/over-ons"
                className="text-on-surface/60 hover:text-primary transition-colors text-sm"
              >
                Over Ons
              </Link>
              <Link
                href="/contact"
                className="text-on-surface/60 hover:text-primary transition-colors text-sm"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h3 className="font-semibold text-primary">
              Contact &amp; Openingstijden
            </h3>
            <ul className="text-sm text-on-surface/60 space-y-2 font-body">
              <li>Streekweg 45, Hoogkarspel</li>
              <li>
                Tel:{" "}
                <a
                  href="tel:+31228561234"
                  className="hover:text-primary transition-colors"
                >
                  0228-561234
                </a>
              </li>
              <li className="pt-2">Ma - Di: Gesloten</li>
              <li>Wo - Do: 16:00 - 00:00</li>
              <li>Vr - Zo: 14:00 - 02:00</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant/20 text-center">
          <p className="text-on-surface/60 text-sm font-body">
            &copy; {new Date().getFullYear()} Eerste Aanleg Hoogkarspel.
            Gezelligheid voorop.
          </p>
        </div>
      </div>
    </footer>
  );
}
