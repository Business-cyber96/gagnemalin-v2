'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Opportunity } from '@/lib/types'
import Link from 'next/link'

export default function Home() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])

  useEffect(() => {
    const fetchOpportunities = async () => {
      const { data } = await supabase
        .from('opportunities')
        .select('*')
        .limit(4)
      
      if (data) setOpportunities(data as Opportunity[])
    }

    fetchOpportunities()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-amber-50/30">
      {/* Premium Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">GM</span>
              </div>
              <div>
                <div className="text-xl font-bold tracking-tight">
                  <span className="text-slate-900">Gagne</span>
                  <span className="text-amber-600 ml-1">Malin</span>
                </div>
              </div>
            </div>
            
            <nav className="hidden lg:flex gap-10 items-center">
              <Link href="/" className="text-slate-600 hover:text-slate-900 font-medium transition">Accueil</Link>
              <Link href="/opportunites" className="text-slate-600 hover:text-slate-900 font-medium transition">Opportunités</Link>
              <Link href="/pricing" className="text-slate-600 hover:text-slate-900 font-medium transition">Tarifs</Link>
              <button className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-semibold transition shadow-lg hover:shadow-xl">
                Se connecter
              </button>
            </nav>

            <button className="lg:hidden bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold">Menu</button>
          </div>
        </div>
      </header>

      {/* Luxe Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-100 to-orange-100 px-4 py-2 rounded-full border border-amber-200/50">
                <span className="w-2 h-2 bg-amber-600 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-amber-900">✨ Plateforme #1 en France</span>
              </div>
              
              <h1 className="text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                <span className="text-slate-900 block">Mieux gagner.</span>
                <span className="text-slate-900 block">Mieux choisir.</span>
                <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent block">Réussir.</span>
              </h1>
              
              <p className="text-lg text-slate-600 leading-relaxed max-w-md">
                GagneMalin sélectionne et analyse les meilleures opportunités pour augmenter vos revenus. Sans effort, sans risque, 100% transparent.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/opportunites" className="px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition text-center">
                  🚀 Découvrir les opportunités
                </Link>
                <button className="px-8 py-4 border-2 border-slate-900 text-slate-900 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition">
                  📖 Voir comment ça marche
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
                <div>
                  <div className="text-3xl font-bold text-slate-900">2,8K</div>
                  <div className="text-sm text-slate-600 mt-1">Utilisateurs actifs</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-600">125K€</div>
                  <div className="text-sm text-slate-600 mt-1">Gagnés ensemble</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900">340+</div>
                  <div className="text-sm text-slate-600 mt-1">Opportunités</div>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-amber-200/30 to-orange-200/30 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-br from-amber-100/30 to-yellow-100/30 rounded-full blur-3xl"></div>

              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200/50">
                <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-12 text-white">
                  <div className="mb-8">
                    <span className="inline-block px-4 py-2 bg-amber-600/20 text-amber-300 rounded-full text-sm font-semibold border border-amber-500/30 mb-4">
                      Total estimé ce mois
                    </span>
                    <div className="text-5xl font-bold">1 250 €</div>
                    <p className="text-slate-300 mt-2">+ 12% vs mois dernier</p>
                  </div>

                  <div className="space-y-4 border-t border-slate-700 pt-6">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">✅ Sélectionné par experts</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">⚡ Résultats en quelques jours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">🔒 100% sécurisé & gratuit</span>
                    </div>
                  </div>

                  <div className="mt-8 h-16 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl flex items-end justify-around px-2 py-2 gap-1">
                    {[3, 4, 2, 5, 3, 4, 5].map((h, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-amber-400 to-orange-400 rounded-sm" style={{height: `${h * 15}%`}}></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white border-t border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-slate-900">Explorez par catégorie</h2>
            <p className="text-xl text-slate-600">5 façons différentes d'augmenter vos revenus</p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { icon: '🏷️', name: 'Cashback', desc: 'Récupérez de l\'argent' },
              { icon: '📋', name: 'Missions', desc: 'Tests & sondages' },
              { icon: '💼', name: 'Jobs', desc: 'Petits boulots' },
              { icon: '💾', name: 'Économiser', desc: 'Réduire les dépenses' },
              { icon: '📈', name: 'Passif', desc: 'Revenus automatiques' },
            ].map((cat) => (
              <div key={cat.name} className="group bg-slate-50 border-2 border-slate-200/50 rounded-2xl p-8 text-center hover:shadow-xl hover:scale-105 transition duration-300 cursor-pointer">
                <div className="text-5xl mb-4 group-hover:scale-125 transition duration-300">{cat.icon}</div>
                <h4 className="font-bold text-lg mb-2 text-slate-900">{cat.name}</h4>
                <p className="text-slate-600 text-sm">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-5xl font-bold mb-3 text-slate-900">Opportunités recommandées</h2>
              <p className="text-lg text-slate-600">Sélectionnées spécialement pour vous</p>
            </div>
            <Link href="/opportunites" className="text-amber-600 hover:text-amber-700 font-bold text-lg">
              Voir toutes →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {opportunities.map((opp) => (
              <div key={opp.id} className="group bg-white rounded-2xl border border-slate-200/50 overflow-hidden hover:shadow-2xl hover:scale-105 transition duration-300">
                <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-6 border-b border-slate-200/30">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
                      {opp.category}
                    </span>
                    <span className="text-3xl font-bold text-amber-600">{opp.gain_estimate}€</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2 text-slate-900">{opp.title}</h3>
                  <p className="text-slate-600 text-sm mb-6">{opp.description}</p>
                  
                  <div className="flex gap-4 text-sm text-slate-600 mb-6 pb-6 border-b border-slate-200">
                    <span>⏱️ {opp.time_estimate}</span>
                    <span>📊 {opp.difficulty}</span>
                  </div>

                  <a 
                    href={opp.affiliate_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block text-center bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white py-3 rounded-lg font-bold transition"
                  >
                    Voir l'offre →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-white">
          <h2 className="text-5xl lg:text-6xl font-bold mb-6">Prêt à changer votre situation ?</h2>
          <p className="text-xl mb-10 text-white/90">Rejoignez les 2800+ utilisateurs qui gagnent déjà plus</p>
          
          <button className="px-12 py-4 bg-white text-amber-600 rounded-xl font-bold text-lg hover:shadow-2xl transition shadow-xl">
            🚀 Commencer gratuitement
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="mb-4">© 2025 GagneMalin. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
