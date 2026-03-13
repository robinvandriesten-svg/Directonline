const usps = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Snel geleverd',
    description: 'Jouw website in 5 werkdagen online — geen eindeloos wachten.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: '100% mobiel-vriendelijk',
    description: 'Alle websites werken perfect op elk scherm en apparaat.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
    title: 'Persoonlijk contact',
    description: 'Je hebt altijd direct contact met mij — geen tussenpersonen.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: 'Transparante prijzen',
    description: 'Vaste prijzen, geen verborgen kosten. Je weet altijd waar je aan toe bent.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'Modern design',
    description: 'Strakke, professionele websites die jouw merk goed neerzetten.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'Na-levering support',
    description: 'Na oplevering sta ik klaar voor vragen en kleine aanpassingen.',
  },
]

export default function About() {
  return (
    <section id="over-mij" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: photo + card */}
          <div className="relative">
            {/* Photo placeholder */}
            <div className="relative w-full aspect-[4/5] max-w-md mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-700">
              {/* Placeholder avatar */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mb-4">
                  <span className="text-5xl font-bold text-white">R</span>
                </div>
                <span className="text-slate-300 font-semibold text-lg">Robin van Driesten</span>
                <span className="text-slate-500 text-sm mt-1">Webdesigner & Ontwikkelaar</span>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-orange-500/10 rounded-tr-full" />
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-slate-800 border border-slate-700 rounded-2xl p-5 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-3xl font-black text-orange-400">5+</div>
                  <div className="text-slate-400 text-xs">jaar ervaring</div>
                </div>
                <div className="w-px h-10 bg-slate-700" />
                <div className="text-center">
                  <div className="text-3xl font-black text-orange-400">50+</div>
                  <div className="text-slate-400 text-xs">projecten</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: content */}
          <div>
            <span className="inline-block text-orange-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Over mij
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Hoi, ik ben Robin.
              <span className="block text-slate-400 font-normal text-2xl mt-2">
                Ik bouw websites die écht werken.
              </span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Ik ben Robin van Driesten, freelance webdesigner en ontwikkelaar.
              Ik help kleine bedrijven, ZZP'ers en startups om professioneel
              online te staan — zonder de complexiteit van grote bureaus.
            </p>
            <p className="text-slate-400 leading-relaxed mb-10">
              Mijn aanpak is direct en eerlijk: vaste prijzen, snelle levering
              en persoonlijk contact. Ik bouw niet alleen je website, ik denk
              mee over hoe jij het meeste uit je online aanwezigheid haalt.
            </p>

            {/* USPs grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {usps.map((usp) => (
                <div key={usp.title} className="flex gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center text-orange-400">
                    {usp.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-0.5">{usp.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{usp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
