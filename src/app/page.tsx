import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Editorial Intro — Split layout, no hero */}
      <section className="pt-32 pb-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Typography side */}
            <div className="md:col-span-7 space-y-8">
              <span className="text-secondary font-semibold tracking-wider text-sm uppercase">
                Café in Hoogkarspel
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline text-primary leading-[1.05]">
                Eerste
                <br />
                Aanleg
              </h1>
              <p className="text-xl md:text-2xl text-on-surface-variant font-body leading-relaxed max-w-lg">
                De gezelligste huiskamer van Hoogkarspel. Waar vrienden
                samenkomen en herinneringen worden gemaakt.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact"
                  className="bg-primary text-on-primary px-8 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition-transform text-center cursor-pointer"
                >
                  Kom langs
                </Link>
                <Link
                  href="/over-ons"
                  className="bg-secondary-fixed text-on-secondary-fixed-variant px-8 py-4 rounded-xl text-lg font-semibold hover:scale-105 transition-transform text-center cursor-pointer"
                >
                  Meer over ons
                </Link>
              </div>
            </div>

            {/* Image side — organic shape */}
            <div className="md:col-span-5 relative">
              <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-[0px_24px_48px_rgba(27,28,26,0.12)] rotate-2 relative">
                <Image
                  src="/images/voorkant-zaak.webp"
                  alt="Café De Eerste Aanleg — een gezellig wit dorpscafé op de hoek van de straat in Hoogkarspel"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
              {/* Floating accent badge */}
              <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-8 bg-secondary-container px-6 py-4 rounded-2xl shadow-xl">
                <p className="font-headline text-lg md:text-xl text-on-secondary-container leading-tight">
                  Al generaties lang
                  <br />
                  <span className="font-bold">het hart van het dorp.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gezelligheid voorop */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-headline text-primary leading-tight">
                Gezelligheid voorop
              </h2>
              <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed font-body">
                <p>
                  Al jaren is Eerste Aanleg dé plek in Hoogkarspel waar de tijd
                  even stil lijkt te staan. Of je nu komt voor een goed gesprek
                  aan de bar, een gezellige middag met de familie, of een
                  spontane borrel met de buren — bij ons voel je je direct thuis.
                </p>
                <p>
                  Onze passie voor gastvrijheid vertaalt zich in een warme sfeer,
                  persoonlijke bediening en een plek waar iedereen welkom is. Van
                  jong tot oud, we maken van elk bezoek een klein feestje.
                </p>
              </div>
              <div className="pt-4">
                <div className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-xl border-l-4 border-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span className="font-body font-semibold">
                    De ontmoetingsplek van het dorp
                  </span>
                </div>
              </div>
            </div>
            <div className="relative mb-12 md:mb-0">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative">
                <Image
                  src="/images/tapbier.webp"
                  alt="Vers bier wordt getapt achter de bar van Eerste Aanleg"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wat bieden wij */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-headline text-primary mb-4">
              Wat bieden wij
            </h2>
            <p className="text-on-surface-variant max-w-xl mx-auto italic font-body">
              Een warm welkom, een koud biertje en de beste sfeer van het dorp.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-surface-container-lowest p-8 rounded-[2rem] flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-primary-container/10 rounded-full flex items-center justify-center mb-6 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 11h1a3 3 0 0 1 0 6h-1" />
                  <path d="M9 12v6" />
                  <path d="M13 12v6" />
                  <path d="M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1 .5 2.5.5S10 2.5 11 2.5s1.44.5 3 .5 2-.5 3-.5 1.72.5 2.5.5a2.5 2.5 0 0 1 0 5c-.78 0-1-.5-2.5-.5" />
                  <path d="M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
                </svg>
              </div>
              <h3 className="text-2xl font-headline mb-4">Koud van de Tap</h3>
              <p className="text-on-surface-variant font-body">
                Altijd een vers getapt biertje uit de koeling. Van Heineken tot
                speciaalbieren — voor ieder wat wils.
              </p>
            </div>

            {/* Card 2 — accent with image */}
            <div className="group bg-secondary-container p-8 rounded-[2rem] flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-on-secondary-container/10 rounded-full flex items-center justify-center mb-6 text-on-secondary-container">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                  <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                  <line x1="6" x2="6" y1="1" y2="4" />
                  <line x1="10" x2="10" y1="1" y2="4" />
                  <line x1="14" x2="14" y1="1" y2="4" />
                </svg>
              </div>
              <h3 className="text-2xl font-headline mb-4 text-on-secondary-container">
                Gezellige Sfeer
              </h3>
              <p className="text-on-secondary-container/80 font-body">
                De warmte van ons café, de lach van de stamgasten en een
                huiskamergevoel dat je nergens anders vindt.
              </p>
              <div className="mt-8 w-full h-48 rounded-xl overflow-hidden shadow-lg relative">
                <Image
                  src="/images/mensen-vieren.webp"
                  alt="Vrolijke mensen proosten samen"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>

            {/* Card 3 */}
            <div className="group bg-surface-container-lowest p-8 rounded-[2rem] flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 bg-primary-container/10 rounded-full flex items-center justify-center mb-6 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                  <line x1="4" x2="4" y1="22" y2="15" />
                </svg>
              </div>
              <h3 className="text-2xl font-headline mb-4">Dorpse Evenementen</h3>
              <p className="text-on-surface-variant font-body">
                Van pubquizzen tot live muziek en feesten — er is altijd wat te
                beleven bij Eerste Aanleg.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-primary text-on-primary rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/20 rounded-full -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-container/15 rounded-full -ml-24 -mb-24" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-headline mb-6">
              Altijd welkom bij ons
            </h2>
            <p className="text-on-primary/80 mb-10 max-w-lg mx-auto font-body">
              Of het nu gaat om een snelle koffie, een gezellige borrel of een
              feestje — de deur staat altijd open.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-secondary-fixed text-on-secondary-fixed-variant px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform cursor-pointer"
            >
              Neem contact op
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
