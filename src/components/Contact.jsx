import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    package: '',
    message: '',
  })
  const [status, setStatus] = useState(null) // null | 'sending' | 'sent' | 'error'

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('sent')
  }

  if (status === 'sent') {
    return (
      <section id="contact" className="py-24 bg-slate-900">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-white text-2xl font-bold mb-3">Bericht verstuurd!</h3>
          <p className="text-slate-400">
            Bedankt voor je bericht. Ik neem zo snel mogelijk contact met je op
            — meestal binnen 1 werkdag.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: info */}
          <div>
            <span className="inline-block text-orange-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Contact
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Klaar om te starten?
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Stuur me een berichtje en ik neem binnen één werkdag contact met
              je op voor een vrijblijvend gesprek. Geen verplichtingen.
            </p>

            {/* Contact details */}
            <div className="space-y-5">
              <a
                href="mailto:robinvandriesten@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-slate-800 border border-slate-700 group-hover:border-orange-500/40 rounded-xl flex items-center justify-center text-orange-400 transition-colors flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-slate-500 text-sm">E-mail</p>
                  <p className="text-white font-medium group-hover:text-orange-400 transition-colors">
                    robinvandriesten@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+31634369048"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-slate-800 border border-slate-700 group-hover:border-orange-500/40 rounded-xl flex items-center justify-center text-orange-400 transition-colors flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Telefoon</p>
                  <p className="text-white font-medium group-hover:text-orange-400 transition-colors">
                    +31 6 343 690 48
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center text-orange-400 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Reactietijd</p>
                  <p className="text-white font-medium">Binnen 1 werkdag</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-2">
                    Naam *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jan de Vries"
                    className="w-full bg-slate-900 border border-slate-700 focus:border-orange-500 rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-2">
                    Telefoon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+31 6 12345678"
                    className="w-full bg-slate-900 border border-slate-700 focus:border-orange-500 rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">
                  E-mailadres *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jan@bedrijf.nl"
                  className="w-full bg-slate-900 border border-slate-700 focus:border-orange-500 rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">
                  Pakket interesse
                </label>
                <select
                  name="package"
                  value={formData.package}
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-700 focus:border-orange-500 rounded-xl px-4 py-3 text-white outline-none transition-colors text-sm"
                >
                  <option value="" className="text-slate-600">Selecteer een pakket...</option>
                  <option value="basis">Basis — €250</option>
                  <option value="compleet">Compleet — €350 (Populair)</option>
                  <option value="premium">Premium — €500</option>
                  <option value="custom">Maatwerk / Overig</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">
                  Jouw bericht *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Vertel iets over je bedrijf en wat je zoekt..."
                  className="w-full bg-slate-900 border border-slate-700 focus:border-orange-500 rounded-xl px-4 py-3 text-white placeholder-slate-600 outline-none transition-colors text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {status === 'sending' ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Verzenden...
                  </>
                ) : (
                  <>
                    Stuur je bericht
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </>
                )}
              </button>

              <p className="text-slate-600 text-xs text-center">
                Ik gebruik jouw gegevens alleen om contact met je op te nemen.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
