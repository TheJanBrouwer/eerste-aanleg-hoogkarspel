import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Over Ons",
  description:
    "Leer meer over Café De Eerste Aanleg in Hoogkarspel. Al generaties lang het hart van het dorp.",
};

export default function OverOns() {
  return (
    <>
      {/* Typographic Opener — no hero, magazine style */}
      <section className="pt-32 pb-16 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-secondary font-semibold tracking-wider text-sm uppercase">
            Onze Historie
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline text-primary leading-[1.05] mt-4 max-w-4xl">
            Het hart van Hoogkarspel
          </h1>
          <p className="mt-6 text-xl text-on-surface-variant font-body max-w-2xl leading-relaxed">
            Een stukje geschiedenis in het hart van het dorp, waar de koffie
            altijd warm is en de gesprekken oprecht.
          </p>
        </div>
      </section>

      {/* Story + Image Grid — flows from the opener */}
      <section className="pb-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Text */}
            <div className="md:col-span-7 space-y-6 text-on-surface-variant leading-relaxed text-lg">
              <p>
                Al generaties lang vormt Eerste Aanleg het sociaal middelpunt van
                Hoogkarspel. Wat begon als een bescheiden pleisterplaats, is
                uitgegroeid tot een modern café met de ziel van vroeger. Wij
                geloven dat een dorp een plek nodig heeft waar de drempel laag is
                en de gastvrijheid hoog.
              </p>
              <p>
                Als familiebedrijf dragen we zorg voor elk detail. Of u nu komt
                voor een snelle lunch, een uitgebreid diner of die legendarische
                vrijdagmiddagborrel — u wordt behandeld als een goede vriend van
                het huis.
              </p>
              <div className="pt-4">
                <div className="inline-flex items-center gap-4 p-6 bg-surface-container-low rounded-xl border-l-4 border-secondary">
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
                    className="text-secondary shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                  <p className="font-medium italic text-on-surface">
                    &ldquo;Bij ons is iedereen welkom, van de vroege vogels tot
                    de late lach.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Asymmetric Image Grid */}
            <div className="md:col-span-5 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-64 rounded-xl overflow-hidden shadow-lg relative">
                  <Image
                    src="/images/glas-heineken.webp"
                    alt="Een koud glas Heineken bij Eerste Aanleg"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 20vw"
                  />
                </div>
                {/* Accent color block instead of third image */}
                <div className="h-48 rounded-xl bg-secondary-container p-6 flex items-end">
                  <p className="font-headline text-lg text-on-secondary-container leading-tight">
                    Al decennia lang het vertrouwde gezicht van het dorp.
                  </p>
                </div>
              </div>
              <div className="pt-12">
                <div className="h-full rounded-xl overflow-hidden shadow-lg relative min-h-[320px]">
                  <Image
                    src="/images/zijkant-zaak.webp"
                    alt="Café De Eerste Aanleg vanaf de zijkant met het rode uithangbord"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 20vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <span className="text-primary-container font-semibold tracking-widest text-xs uppercase">
              Onze Visie
            </span>
            <h2 className="text-4xl md:text-5xl font-headline text-primary">
              Een plek voor iedereen
            </h2>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              Onze visie is simpel: we willen de &lsquo;woonkamer van het
              dorp&rsquo; zijn. Geen poespas, maar eerlijke producten, nuchtere
              West-Friese gezelligheid en een glimlach bij binnenkomst. In een
              wereld die steeds sneller gaat, bieden wij een plek om even te
              vertragen.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
              <div className="p-8 bg-surface-container-lowest rounded-xl shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary mx-auto" aria-hidden="true">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                  <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                  <line x1="6" x2="6" y1="1" y2="4" />
                  <line x1="10" x2="10" y1="1" y2="4" />
                  <line x1="14" x2="14" y1="1" y2="4" />
                </svg>
                <h3 className="text-xl font-headline mt-4 mb-2">Lokale Kwaliteit</h3>
                <p className="text-sm text-on-surface-variant">
                  We werken samen met lokale leveranciers voor de beste smaken
                  uit de regio.
                </p>
              </div>
              <div className="p-8 bg-surface-container-lowest rounded-xl shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary mx-auto" aria-hidden="true">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                <h3 className="text-xl font-headline mt-4 mb-2">Huiskamergevoel</h3>
                <p className="text-sm text-on-surface-variant">
                  Comfortabele hoekjes en een grote stamtafel waar altijd plek is
                  voor een praatje.
                </p>
              </div>
              <div className="p-8 bg-surface-container-lowest rounded-xl shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary mx-auto" aria-hidden="true">
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                  <line x1="4" x2="4" y1="22" y2="15" />
                </svg>
                <h3 className="text-xl font-headline mt-4 mb-2">Evenementen</h3>
                <p className="text-sm text-on-surface-variant">
                  Van live muziek tot pubquizzen — er gebeurt altijd wat bij
                  Eerste Aanleg.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* De Gastheer Card */}
      <section className="py-24 bg-surface">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-secondary-container rounded-[2rem] p-12 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
            <div className="relative z-10 md:w-3/5 space-y-6">
              <h2 className="text-3xl md:text-4xl font-headline text-on-secondary-container leading-tight">
                &ldquo;Wij heten u graag van harte welkom aan onze bar of aan
                tafel.&rdquo;
              </h2>
              <p className="text-on-secondary-fixed-variant font-medium">
                — Team Eerste Aanleg
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block bg-primary text-on-primary px-8 py-3 rounded-xl font-semibold hover:scale-105 transition-transform cursor-pointer"
              >
                Neem contact op
              </Link>
            </div>
            <div className="md:w-2/5 relative z-10">
              <div className="aspect-square rounded-2xl overflow-hidden border-8 border-surface shadow-2xl rotate-3 relative">
                <Image
                  src="/images/bucket-heineken.webp"
                  alt="Een emmer vol koude biertjes klaar voor de gasten"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 80vw, 30vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
