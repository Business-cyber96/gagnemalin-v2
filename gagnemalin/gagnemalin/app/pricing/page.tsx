'use client'

import Link from 'next/link'

export default function PricingPage() {
  const plans = [
    {
      name: 'Gratuit',
      price: '0€',
      period: 'pour toujours',
      description: 'Parfait pour commencer',
      color: 'from-gray-50 to-gray-100',
      icon: '⭐',
      features: [
        { text: '10 opportunités par mois', included: true },
        { text: 'Accès aux sondages', included: true },
        { text: 'Support communautaire', included: true },
        { text: 'Alertes personnalisées', included: false },
        { text: 'Coaching & conseils', included: false },
      ],
      cta: { text: 'Commencer gratuitement', style: 'bg-gray-200 text-gray-900 hover:bg-gray-300' },
    },
    {
      name: 'Essai Premium',
      price: '9,90€',
      period: '7 jours gratuits, puis',
      description: 'Meilleure option pour débuter',
      color: 'from-amber-50 to-orange-100',
      icon: '🚀',
      popular: true,
      features: [
        { text: 'Toutes les opportunités', included: true },
        { text: 'Alertes personnalisées', included: true },
        { text: 'Support prioritaire', included: true },
        { text: 'Coaching & conseils', included: true },
        { text: 'Accès exclusif', included: true },
      ],
      cta: { text: 'Essayer 7 jours', style: 'bg-amber-500 text-white hover:bg-amber-600' },
    },
    {
      name: 'Premium',
      price: '19,90€',
      period: 'par mois',
      description: 'Pour les sérieux',
      color: 'from-gray-50 to-gray-100',
      icon: '💎',
      features: [
        { text: 'Toutes les opportunités', included: true },
        { text: 'Alertes personnalisées', included: true },
        { text: 'Support VIP 24/7', included: true },
        { text: 'Coaching illimité', included: true },
        { text: 'Accès aux bêta features', included: true },
      ],
      cta: { text: 'Choisir Premium', style: 'bg-gray-900 text-white hover:bg-gray-800' },
    },
  ]

  const faqs = [
    {
      q: 'Puis-je annuler mon abonnement ?',
      a: 'Oui, absolument. À tout moment, sans frais supplémentaires ni contrat caché.',
    },
    {
      q: 'Comment je reçois l\'argent gagné ?',
      a: 'Via virement bancaire, PayPal ou Wise. Retrait dès 10€ accumulés.',
    },
    {
      q: 'Les gains sont-ils garantis ?',
      a: 'Non, les gains dépendent des opportunités disponibles et de votre engagement. Aucune garantie.',
    },
    {
      q: 'Y a-t-il un engagement minimum ?',
      a: 'Non, vous êtes complètement libre. Vous pouvez arrêter quand vous le souhaitez.',
    },
    {
      q: 'C\'est quoi la différence Trial et Premium ?',
      a: 'Trial = 7 jours gratuits à 9,90€/mois. Premium = accès complet à 19,90€/mois. Le Trial devient Premium après 7 jours.',
    },
    {
      q: 'Les données sont-elles sécurisées ?',
      a: 'Oui, 100% sécurisé. Données chiffrées, hébergées sur Supabase (infrastructure de classe mondiale).',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="text-2xl font-bold">
              <span className="text-gray-900">Gagne</span>
              <span className="text-amber-500">Malin</span>
            </Link>
            <nav className="hidden md:flex gap-8">
              <Link href="/" className="text-gray-700 hover:text-gray-900">Accueil</Link>
              <Link href="/opportunites" className="text-gray-700 hover:text-gray-900">Opportunités</Link>
              <Link href="/pricing" className="text-gray-900 font-semibold">Tarifs</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-block bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
            ✨ Plans simples et transparents
          </div>
          <h1 className="text-5xl font-bold mb-4">Choisissez votre formule</h1>
          <p className="text-xl text-gray-600">
            Commencez gratuit, ou déverrouillez toutes les opportunités
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-gradient-to-br ${plan.color} rounded-3xl p-8 border-2 ${
                  plan.popular ? 'border-amber-500 transform scale-105' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap">
                    ⭐ PLUS POPULAIRE
                  </div>
                )}

                <div className="mb-8">
                  <div className="text-5xl mb-3">{plan.icon}</div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 text-sm">{plan.period}</span>
                  </div>
                </div>

                <button className={`w-full py-4 rounded-xl font-bold text-lg transition-all mb-8 ${plan.cta.style}`}>
                  {plan.cta.text}
                </button>

                <div className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className={`text-2xl ${feature.included ? '✅' : '❌'}`}></span>
                      <span className={feature.included ? 'text-gray-900 font-medium' : 'text-gray-500 line-through'}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Guarantee */}
          <div className="mt-16 bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="text-2xl font-bold mb-2">Garantie 100% satisfait</h3>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Pas satisfait ? Remboursement intégral dans les 30 jours, sans questions posées.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Comparaison détaillée</h2>
          
          <div className="bg-white rounded-2xl overflow-hidden border-2 border-gray-200">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200 bg-gradient-to-r from-gray-50 to-amber-50">
                  <th className="px-6 py-4 text-left font-bold text-gray-900">Fonctionnalité</th>
                  <th className="px-6 py-4 text-center font-bold text-gray-900">Gratuit</th>
                  <th className="px-6 py-4 text-center font-bold text-amber-600">Trial</th>
                  <th className="px-6 py-4 text-center font-bold text-gray-900">Premium</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Opportunités disponibles', free: '10/mois', trial: '∞', premium: '∞' },
                  { feature: 'Alertes personnalisées', free: '❌', trial: '✅', premium: '✅' },
                  { feature: 'Support', free: 'Communauté', trial: 'Prioritaire', premium: 'VIP 24/7' },
                  { feature: 'Coaching', free: '❌', trial: '✅', premium: '✅' },
                  { feature: 'Accès aux bêtas', free: '❌', trial: '❌', premium: '✅' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-900">{row.feature}</td>
                    <td className="px-6 py-4 text-center text-gray-600">{row.free}</td>
                    <td className="px-6 py-4 text-center text-amber-600">{row.trial}</td>
                    <td className="px-6 py-4 text-center text-gray-900">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Questions fréquentes</h2>
          
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 hover:border-amber-300 transition-all">
                <h3 className="text-lg font-bold text-gray-900 mb-3">❓ {faq.q}</h3>
                <p className="text-gray-700">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-gradient-to-r from-amber-500 to-orange-600">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Prêt à commencer ?</h2>
          <p className="text-xl mb-8 text-white/90">
            Rejoignez les milliers d'utilisateurs qui gagnent déjà plus chaque mois
          </p>
          <button className="bg-white text-amber-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl">
            🚀 Accéder maintenant
          </button>
          <p className="text-white/80 text-sm mt-6">Pas de carte bancaire • Accès immédiat • Support en français</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-4">© 2025 GagneMalin. Tous droits réservés.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-white">Conditions</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
            <a href="mailto:contact@gagnemalin.fr" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
