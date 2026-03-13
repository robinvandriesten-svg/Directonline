const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Extra pagina',
    price: '€40',
    unit: 'per pagina',
    description:
      'Extra pagina\'s toevoegen aan je bestaande website. Denk aan een portfolio, diensten-overzicht, team- of over-ons pagina.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: 'SEO-optimalisatie',
    price: '€75',
    unit: 'eenmalig',
    description:
      'Uitgebreide zoekmachine-optimalisatie: keyword-onderzoek, meta-tags, snelheidsoptimalisatie en technische SEO.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    ),
    title: 'Meertalige website',
    price: '€120',
    unit: 'per extra taal',
    description:
      'Jouw website in meerdere talen. Ik vertaal de structuur en zorg voor een nette taalwisselmogelijkheid.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Onderhoud & updates',
    price: '€30',
    unit: 'per maand',
    description:
      'Maandelijks onderhoud: security-updates, content-aanpassingen, back-ups en technische monitoring van je website.',
  },
]

export default function ExtraServices() {
  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-orange-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Add-ons
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Extra diensten
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Breid je website uit met één van deze extra diensten. Combineer
            wat jij nodig hebt.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-slate-800 border border-slate-700 hover:border-orange-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center text-orange-400 mb-5 group-hover:bg-orange-500/20 transition-colors">
                {service.icon}
              </div>

              {/* Title & price */}
              <h3 className="text-white font-bold text-lg mb-1">{service.title}</h3>
              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="text-orange-400 font-bold text-2xl">{service.price}</span>
                <span className="text-slate-500 text-sm">{service.unit}</span>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 bg-slate-800 border border-slate-700 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-shrink-0 w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="text-white font-semibold mb-1">Maatwerk nodig?</h4>
            <p className="text-slate-400 text-sm">
              Heb je specifieke wensen die hier niet bij staan? Neem contact op
              en ik maak een offerte op maat.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            Vraag offerte aan
          </a>
        </div>
      </div>
    </section>
  )
}
