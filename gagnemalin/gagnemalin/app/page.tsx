'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Opportunity } from '@/lib/types'
import Link from 'next/link'

export default function Home() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [stats] = useState({
    users: 2847,
    gained: 125000,
    opportunities: 340,
  })

  useEffect(() => {
    const fetchOpportunities = async () => {
      const { data } = await supabase
        .from('opportunities')
        .select('*')
        .limit(6)
      
      if (data) setOpportunities(data as Opportunity[])
    }

    fetchOpportunities()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">
                <span className="text-gray-900">Gagne</span>
                <span className="text-amber-500">Malin</span>
              </div>
            </div>
            
            <nav className="hidden md:flex gap-8 items-center">
              <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">Accueil</Link>
              <Link href="/opportunites" className="text-gray-700 hover:text-gray-900 font-medium">Opportunités</Link>
              <Link href="/pricing" className="text-gray-700 hover:text-gray-900 font-medium">Tarifs</Link>
              <button className="btn-primary">Se connecter</button>
            </nav>

            <button className="md:hidden bg-amber-500 text-white px-4 py-2 rounded-lg">Menu</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-amber-50 section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInUp">
              <div className="inline-block bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                ✨ Plateforme #1 en France
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                <span className="text-gray-900">Mieux gagner.</span>
                <br />
                <span className="text-gray-900">Mieux choisir.</span>
                <br />
                <span className="gradient-text">Réussir.</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                GagneMalin sélectionne et analyse pour vous les meilleures opportunités pour augmenter vos revenus. Sans effort, sans risque.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/opportunites" className="btn-primary text-center">
                  🚀 Découvrir les opportunités
                </Link>
                <button className="btn-secondary text-center">
                  📖 Voir comment ça marche
                </button>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stats.users.toLocaleString()}</div>
                  <div className="text-gray-600">Utilisateurs actifs</div>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div>
                  <div className="text-2xl font-bold text-amber-600">{stats.gained.toLocaleString()}€</div>
                  <div className="text-gray-600">Gagnés ensemble</div>
                </div>
                <div className="w-px h-12 bg-gray-300"></div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stats.opportunities}</div>
                  <div className="text-gray-600">Opportunités</div>
                </div>
              </div>
            </div>

            <div className="relative animate-slideInRight">
              <div className="relative bg-gradient-to-br from-amber-100 to-orange-200 rounded-2xl p-8 shadow-2xl">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-amber-400 rounded-full opacity-20 blur-2xl"></div>
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-orange-300 rounded-full opacity-20 blur-2xl"></div>
                
                <div className="relative bg-white rounded-xl p-8 shadow-xl">
                  <div className="text-center mb-6">
                    <div className="text-5xl font-bold text-amber-600 mb-2">1250€</div>
                    <div className="text-gray-600">gagné en moyenne par nos utilisateurs</div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-2xl">✅</span>
                      <span className="text-gray-700">Sélectionné par experts</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-2xl">⚡</span>
                      <span className="text-gray-700">Résultats en quelques jours</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-2xl">🔒</span>
                      <span className="text-gray-700">100% sécurisé & gratuit</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-2xl">📱</span>
                      <span className="text-gray-700">Accessible partout</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Explorez par catégorie</h2>
            <p className="text-xl text-gray-600">5 façons différentes d'augmenter vos revenus</p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { icon: '🏷️', name: 'Cashback', desc: 'Récupérez de l\'argent sur vos achats', color: 'from-blue-50 to-blue-100', border: 'border-blue-200' },
              { icon: '📋', name: 'Missions', desc: 'Tests & sondages rémunérés', color: 'from-purple-50 to-purple-100', border: 'border-purple-200' },
              { icon: '💼', name: 'Jobs', desc: 'Petits boulots flexibles', color: 'from-green-50 to-green-100', border: 'border-green-200' },
              { icon: '💾', name: 'Économiser', desc: 'Réduire vos dépenses', color: 'from-orange-50 to-orange-100', border: 'border-orange-200' },
              { icon: '📈', name: 'Passif', desc: 'Revenus automatiques', color: 'from-red-50 to-red-100', border: 'border-red-200' },
            ].map((cat) => (
              <div key={cat.name} className={`bg-gradient-to-br ${cat.color} border-2 ${cat.border} rounded-2xl p-8 text-center card-hover cursor-pointer`}>
                <div className="text-5xl mb-4">{cat.icon}</div>
                <h4 className="font-bold text-lg mb-2 text-gray-900">{cat.name}</h4>
                <p className="text-gray-700 text-sm">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Opportunities */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Opportunités recommandées</h2>
              <p className="text-gray-600">Sélectionnées spécialement pour vous</p>
            </div>
            <Link href="/opportunites" className="text-amber-600 hover:text-amber-700 font-semibold">
              Voir toutes →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {opportunities.map((opp) => (
              <div key={opp.id} className="bg-white rounded-2xl border border-gray-200 p-6 card-hover">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-sm bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-semibold">
                    {opp.category}
                  </span>
                  <span className="text-3xl font-bold text-amber-600">{opp.gain_estimate}€</span>
                </div>
                
                <h3 className="text-lg font-bold mb-2 text-gray-900">{opp.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{opp.description}</p>
                
                <div className="flex gap-3 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-1">
                    <span>⏱️</span>
                    <span>{opp.time_estimate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>📊</span>
                    <span>{opp.difficulty}</span>
                  </div>
                </div>

                <a 
                  href={opp.affiliate_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 font-semibold transition-all"
                >
                  Voir l'offre →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Comment ça marche</h2>
            <p className="text-xl text-gray-600">3 étapes simples pour commencer</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '1', title: 'S\'inscrire', desc: 'Créez votre compte en 2 minutes', icon: '📝' },
              { num: '2', title: 'Découvrir', desc: 'Explorez les opportunités adaptées', icon: '🔍' },
              { num: '3', title: 'Gagner', desc: 'Commencez à augmenter vos revenus', icon: '💰' },
            ].map((step) => (
              <div key={step.num} className="relative">
                <div className="text-center">
                  <div className="w-16 h-16 bg-amber-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                    {step.num}
                  </div>
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-to-r from-gray-900 via-gray-800 to-amber-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-white mb-16">
            <h2 className="text-4xl font-bold mb-4">Nos résultats parlent d'eux-mêmes</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: 'Utilisateurs', value: '+2800', icon: '👥' },
              { label: 'Gains totaux', value: '+125K€', icon: '💸' },
              { label: 'Taux de satisfaction', value: '98%', icon: '⭐' },
              { label: 'Opportunités', value: '340+', icon: '🎯' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold text-amber-400 mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Ce que nos utilisateurs disent</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Marie L.', city: 'Paris', text: 'J\'ai gagné 300€ en 2 semaines! GagneMalin m\'a vraiment aidée.', gain: '300€' },
              { name: 'Thomas P.', city: 'Lyon', text: 'Parfait pour les étudiants. Super simple et ça rapporte vraiment.', gain: '450€' },
              { name: 'Sophie M.', city: 'Marseille', text: 'La meilleure plateforme! Plein d\'opportunités intéressantes.', gain: '620€' },
            ].map((testi, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-200 card-hover">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full"></div>
                  <div>
                    <div className="font-bold text-gray-900">{testi.name}</div>
                    <div className="text-sm text-gray-600">{testi.city}</div>
                  </div>
                </div>
                <div className="text-yellow-400 mb-3">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-700 mb-4">"{testi.text}"</p>
                <div className="text-2xl font-bold text-amber-600">+{testi.gain}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden section-padding bg-gradient-to-r from-amber-500 to-orange-600">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl font-bold text-white mb-6">Prêt à changer votre situation ?</h2>
          <p className="text-xl text-white/90 mb-8">Rejoignez les 2800+ utilisateurs qui gagnent déjà plus chaque mois</p>
          
          <button className="bg-white text-amber-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-xl">
            🚀 Commencer gratuitement maintenant
          </button>
          
          <p className="text-white/80 text-sm mt-6">Pas de carte bancaire requise • Accès immédiat • 100% gratuit</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div>
              <h3 className="font-bold text-white mb-4 text-lg">GagneMalin</h3>
              <p className="text-sm">La plateforme #1 pour augmenter vos revenus en France.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Produit</h4>
              <ul className="text-sm space-y-2">
                <li><Link href="/opportunites" className="hover:text-white">Opportunités</Link></li>
                <li><Link href="/pricing" className="hover:text-white">Tarifs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Ressources</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Guide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Légal</h4>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-white">Conditions</a></li>
                <li><a href="#" className="hover:text-white">Confidentialité</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <p className="text-sm">contact@gagnemalin.fr</p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2025 GagneMalin. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
