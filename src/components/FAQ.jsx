import { useState } from 'react'

const faqs = [
  {
    question: 'Hoe snel is mijn website klaar?',
    answer:
      'Bij het Basis pakket lever ik binnen 5 werkdagen. Het Compleet pakket heeft een levertijd van 7 werkdagen, en het Premium pakket 10 werkdagen. Dit is altijd na ontvangst van alle benodigde informatie en content van jou.',
  },
  {
    question: 'Wat heb ik nodig om te beginnen?',
    answer:
      'Ik heb een domeinnaam nodig (of ik help je er een te registreren), jouw logo, teksten en eventuele afbeeldingen. Geen zorgen als je dat nog niet allemaal hebt — we bespreken het tijdens de intake en ik help je op weg.',
  },
  {
    question: 'Kan ik zelf de website aanpassen?',
    answer:
      'Ja! Ik bouw websites op een gebruiksvriendelijk CMS (inhoudbeheersysteem) waarmee jij zelf eenvoudig teksten en afbeeldingen kunt aanpassen. Ik geef je een korte instructie hoe dat werkt.',
  },
  {
    question: 'Wat als ik niet tevreden ben?',
    answer:
      'Je kunt altijd feedback geven tijdens het bouwproces via de inbegrepen revisierondes. Ik pas aan totdat jij tevreden bent. Pas als je akkoord geeft, gaat de website online.',
  },
  {
    question: 'Is hosting inbegrepen bij de prijs?',
    answer:
      'De pakketprijzen zijn voor het bouwen van de website. Hosting en domein komen daarboven — dit kost gemiddeld €8–15 per maand. Ik help je de beste keuze maken en alles instellen.',
  },
  {
    question: 'Bouw je ook webshops?',
    answer:
      'Ja, ik bouw ook eenvoudige webshops. Dit is maatwerk en wordt apart geoffreerd. Neem contact op voor een offerte op maat.',
  },
  {
    question: 'Kan ik meer pagina\'s toevoegen later?',
    answer:
      'Zeker! Via de extra diensten kun je later altijd pagina\'s toevoegen voor €40 per pagina. Je hoeft niet alles in één keer te beslissen.',
  },
  {
    question: 'Werk je ook samen met bestaande bedrijven?',
    answer:
      'Ja, ik help zowel startende ondernemers als bestaande bedrijven die een verouderde website willen vernieuwen of uitbreiden. We kijken samen wat het beste past bij jouw situatie.',
  },
]

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border border-slate-700 rounded-2xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-slate-800/50 transition-colors"
      >
        <span className="text-white font-semibold pr-4">{question}</span>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center transition-transform duration-300 ${
            isOpen ? 'rotate-45 bg-orange-500' : ''
          }`}
        >
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v12M6 12h12"
            />
          </svg>
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-64' : 'max-h-0'
        }`}
      >
        <p className="px-6 pb-5 text-slate-400 leading-relaxed">{answer}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="py-24 bg-slate-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-orange-400 text-sm font-semibold tracking-widest uppercase mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Veelgestelde vragen
          </h2>
          <p className="text-slate-400 text-lg">
            Staat jouw vraag er niet bij? Neem gerust contact op.
          </p>
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 mb-4">Nog een vraag?</p>
          <a
            href="mailto:robinvandriesten@gmail.com"
            className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            robinvandriesten@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
