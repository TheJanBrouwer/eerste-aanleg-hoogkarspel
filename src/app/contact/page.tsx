import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem contact op met Café De Eerste Aanleg in Hoogkarspel. Reserveer een tafel of stel een vraag.",
};

export default function Contact() {
  return (
    <>
      {/* Typographic Opener with inline accent */}
      <header className="max-w-7xl mx-auto px-6 pt-32 pb-8">
        <div className="flex flex-col md:flex-row md:items-end gap-8">
          <div className="flex-1">
            <span className="text-secondary font-semibold tracking-wider text-sm uppercase">
              We horen graag van u
            </span>
            <h1 className="font-headline text-5xl md:text-7xl text-primary mt-4 mb-4">
              Neem Contact Op
            </h1>
            <p className="text-lg text-on-surface-variant max-w-2xl font-body">
              Heeft u een vraag, wilt u een tafel reserveren of een evenement
              organiseren? We staan u graag te woord in ons gezellige café in
              Hoogkarspel.
            </p>
          </div>
          {/* Small accent image */}
          <div className="hidden md:block w-48 h-32 rounded-xl overflow-hidden shadow-lg shrink-0 relative -rotate-2">
            <Image
              src="/images/koelkast-heineken.webp"
              alt="Koelkast vol koude Heineken flesjes"
              fill
              className="object-cover"
              sizes="200px"
            />
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column — Info */}
        <div className="lg:col-span-5 space-y-8">
          {/* Location */}
          <div className="bg-surface-container-low p-8 rounded-xl space-y-6">
            <div className="flex items-start gap-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary shrink-0 mt-1"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <h3 className="font-headline text-2xl text-primary mb-2">
                  Onze Locatie
                </h3>
                <p className="text-on-surface-variant leading-relaxed font-body">
                  Streekweg 45
                  <br />
                  1616 AR Hoogkarspel
                  <br />
                  Noord-Holland, Nederland
                </p>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative w-full h-48 rounded-xl overflow-hidden bg-surface-container-high flex items-center justify-center">
              <a
                href="https://maps.google.com/?q=Eerste+Aanleg+Hoogkarspel"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-on-primary px-4 py-2 rounded-full shadow-lg flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" fill="white" />
                </svg>
                <span className="text-xs font-bold uppercase tracking-wider">
                  Bekijk op kaart
                </span>
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0px_12px_32px_rgba(27,28,26,0.06)]">
            <div className="flex items-center gap-4 mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <h3 className="font-headline text-2xl text-primary">
                Openingstijden
              </h3>
            </div>
            <ul className="space-y-4 font-body">
              <li className="flex justify-between items-center pb-2 border-b border-outline-variant/20">
                <span className="font-semibold">Maandag - Dinsdag</span>
                <span className="text-on-surface-variant italic">Gesloten</span>
              </li>
              <li className="flex justify-between items-center pb-2 border-b border-outline-variant/20">
                <span>Woensdag - Donderdag</span>
                <span className="text-on-surface-variant">16:00 - 00:00</span>
              </li>
              <li className="flex justify-between items-center pb-2 border-b border-outline-variant/20">
                <span className="font-bold text-primary">
                  Vrijdag - Zaterdag
                </span>
                <span className="font-bold text-primary">14:00 - 02:00</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Zondag</span>
                <span className="text-on-surface-variant">14:00 - 00:00</span>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="bg-secondary-container p-8 rounded-xl text-on-secondary-container">
            <h3 className="font-headline text-2xl mb-4">Volg ons</h3>
            <p className="mb-6 opacity-90 font-body">
              Blijf op de hoogte van onze evenementen, dagschotels en gezellige
              avonden.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-on-secondary-container/10 p-3 rounded-full hover:scale-110 transition-transform cursor-pointer"
                aria-label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="bg-on-secondary-container/10 p-3 rounded-full hover:scale-110 transition-transform cursor-pointer"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column — Form */}
        <div className="lg:col-span-7 bg-surface p-8 md:p-12 rounded-xl border border-outline-variant/20">
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="voornaam"
                  className="text-sm font-bold text-primary uppercase tracking-wider font-body"
                >
                  Voornaam
                </label>
                <input
                  id="voornaam"
                  type="text"
                  placeholder="Uw naam"
                  className="w-full bg-surface-container-high border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/50 text-on-surface"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-bold text-primary uppercase tracking-wider font-body"
                >
                  E-mailadres
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="voorbeeld@mail.com"
                  className="w-full bg-surface-container-high border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/50 text-on-surface"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="onderwerp"
                className="text-sm font-bold text-primary uppercase tracking-wider font-body"
              >
                Onderwerp
              </label>
              <select
                id="onderwerp"
                className="w-full bg-surface-container-high border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all text-on-surface-variant"
              >
                <option>Algemene Vraag</option>
                <option>Reservering</option>
                <option>Feesten &amp; Partijen</option>
                <option>Overig</option>
              </select>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="bericht"
                className="text-sm font-bold text-primary uppercase tracking-wider font-body"
              >
                Bericht
              </label>
              <textarea
                id="bericht"
                rows={6}
                placeholder="Vertel ons hoe we u kunnen helpen..."
                className="w-full bg-surface-container-high border-none rounded-lg p-4 focus:ring-2 focus:ring-primary transition-all placeholder:text-on-surface-variant/50 text-on-surface resize-y"
              />
            </div>
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-primary text-on-primary py-5 rounded-xl text-lg font-bold flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-lg cursor-pointer"
              >
                Verstuur Bericht
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant text-center font-body">
              Door dit formulier te versturen gaat u akkoord met ons
              privacybeleid.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
