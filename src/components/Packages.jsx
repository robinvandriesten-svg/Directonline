const packages = [
  {
    name: 'Basis',
    price: '€250',
    period: 'eenmalig',
    tagline: 'Perfect voor een eerste online aanwezigheid',
    delivery: '5 werkdagen',
    popular: false,
    color: 'border-slate-700',
    badge: null,
    features: [
      'Onepager (alles-op-één-pagina)',
      'Mobiel-vriendelijk design',
      'Contactformulier',
      'Koppeling domeinnaam',
      'Basis SEO-optimalisatie',
      '1 revisieronde',
    ],
    notIncluded: [
      'Meerdere pagina\'s',
      'Blog of webshop',
    ],
    cta: 'Kies Basis',
    ctaStyle: 'border border-slate-600 hover:border-orange-500 text-white hover:text-orange-400',
  },
  {
    name: 'Compleet',
    price: '€350',
    period: 'eenmalig',
    tagline: 'De beste keuze voor groeiende bedrijven',
    delivery: '7 werkdagen',
    popular: true,
    color: 'border-orange-500/60',
    badge: 'Meest gekozen',
    features: [
      'Homepage + 5 pagina\'s',
      'Mobiel-vriendelijk design',
      'Contactformulier',
      'Koppeling domeinnaam',
      'Uitgebreide SEO-optimalisatie',
      '2 revisierondes',
      'Google Analytics koppeling',
      'Sitemap & robots.txt',
    ],
    notIncluded: [],
    cta: 'Kies Compleet',
    ctaStyle: 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/25',
  },
  {
    name: 'Premium',
    price: '€500',
    period: 'eenmalig',
    tagline: 'Maximale impact met extra mogelijkheden',
    delivery: '10 werkdagen',
    popular: false,
    color: 'border-slate-700',
    badge: null,
    features: [
      'Homepage + 10 pagina\'s',
      'Mobiel-vriendelijk design',
      'Contactformulier',
      'Koppeling domeinnaam',
      'Uitgebreide SEO-optimalisatie',
      '3 revisierondes',
      'Google Analytics koppeling',
      'Sitemap & robots.txt',
      '1 add-on naar keuze',
      'Prioriteitsondersteuning',
    ],
    notIncluded: [],
    cta: 'Kies Premium',
    ctaStyle: 'border border-slate-600 hover:border-orange-500 text-white hover:text-orange-400',
  },
]

export default function Packages() {
  return (
    <section id="pakketten" className="py-24 bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-orange-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Pakketten
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Transparante, vaste prijzen
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Geen uur-tarieven, geen verrassingen. Je kiest een pakket en je weet
            precies wat je krijgt — en voor welke prijs.
          </p>
        </div>

        {/* Packages grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative bg-slate-900 border-2 ${pkg.color} rounded-3xl p-8 flex flex-col ${pkg.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {/* Popular badge */}
              {pkg.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 bg-orange-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {pkg.badge}
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="mb-8">
                <h3 className="text-white font-bold text-2xl mb-1">{pkg.name}</h3>
                <p className="text-slate-500 text-sm mb-5">{pkg.tagline}</p>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-black text-white">{pkg.price}</span>
                  <span className="text-slate-500 text-sm mb-2">{pkg.period}</span>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-orange-400 text-sm font-medium">Levering: {pkg.delivery}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center mt-0.5">
                      <svg className="w-3 h-3 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </li>
                ))}
                {pkg.notIncluded.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 opacity-40">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center mt-0.5">
                      <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <span className="text-slate-500 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                className={`w-full py-3.5 px-6 rounded-xl font-semibold text-center transition-all duration-200 block ${pkg.ctaStyle}`}
              >
                {pkg.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-500 text-sm mt-8">
          Alle pakketten zijn eenmalige kosten. Hosting en domein zijn los — vanaf ca. €10/maand.
        </p>
      </div>
    </section>
  )
}
