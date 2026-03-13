const steps = [
  {
    number: '01',
    title: 'Intake',
    description:
      'We beginnen met een kort gesprek of vragenlijst. Ik leer jouw bedrijf kennen: wat je doet, wie je klanten zijn en wat je wilt bereiken met je website.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    color: 'from-blue-500/20 to-blue-600/10',
    border: 'border-blue-500/30',
    iconBg: 'bg-blue-500/10 text-blue-400',
  },
  {
    number: '02',
    title: 'Structuur',
    description:
      'Op basis van je wensen maak ik een duidelijke structuur voor je website. Welke pagina\'s, welke inhoud en hoe alles samenhangt. Jij hebt altijd inspraak.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    color: 'from-purple-500/20 to-purple-600/10',
    border: 'border-purple-500/30',
    iconBg: 'bg-purple-500/10 text-purple-400',
  },
  {
    number: '03',
    title: 'Bouwen',
    description:
      'Ik bouw jouw website: strak, snel en mobiel-vriendelijk. Je ontvangt tussentijdse updates en kunt feedback geven. Geen verrassingen achteraf.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    color: 'from-orange-500/20 to-orange-600/10',
    border: 'border-orange-500/30',
    iconBg: 'bg-orange-500/10 text-orange-400',
  },
  {
    number: '04',
    title: 'Online',
    description:
      'Na jouw goedkeuring gaat de website live. Ik zorg voor hosting, domeinkoppeling en de technische setup — zodat jij je nergens zorgen over hoeft te maken.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l14 9-14 9V3z" />
      </svg>
    ),
    color: 'from-green-500/20 to-green-600/10',
    border: 'border-green-500/30',
    iconBg: 'bg-green-500/10 text-green-400',
  },
]

export default function Process() {
  return (
    <section id="werkwijze" className="py-24 bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-orange-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Werkwijze
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Wat ik voor je doe
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Van eerste contact tot jouw website live — een helder, stressloos
            proces in 4 stappen.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              {/* Connector line (desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-px bg-slate-700 z-0 -translate-y-1/2" style={{ width: 'calc(100% - 3rem)', left: '100%' }} />
              )}

              <div
                className={`relative bg-gradient-to-br ${step.color} border ${step.border} rounded-2xl p-6 h-full transition-transform duration-300 group-hover:-translate-y-1`}
              >
                {/* Step number */}
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl ${step.iconBg} flex items-center justify-center`}>
                    {step.icon}
                  </div>
                  <span className="text-5xl font-black text-white/5 leading-none select-none">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-400 mb-4">
            Klaar om te starten? Plan een gratis kennismakingsgesprek.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
          >
            Neem contact op
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
