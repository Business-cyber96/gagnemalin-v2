'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Opportunity } from '@/lib/types'
import Link from 'next/link'

export default function OpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [filtered, setFiltered] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('gain')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchOpportunities = async () => {
      const { data } = await supabase
        .from('opportunities')
        .select('*')
        .eq('is_active', true)
      
      if (data) {
        setOpportunities(data as Opportunity[])
        setFiltered(data as Opportunity[])
      }
      setLoading(false)
    }

    fetchOpportunities()
  }, [])

  useEffect(() => {
    let result = opportunities.filter(opp => 
      opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.description.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (selectedCategory !== 'all') {
      result = result.filter(opp => opp.category === selectedCategory)
    }

    if (sortBy === 'gain') {
      result.sort((a, b) => (b.gain_estimate || 0) - (a.gain_estimate || 0))
    } else if (sortBy === 'time') {
      result.sort((a, b) => {
        const timeA = parseInt(a.time_estimate) || 0
        const timeB = parseInt(b.time_estimate) || 0
        return timeA - timeB
      })
    }

    setFiltered(result)
  }, [selectedCategory, sortBy, opportunities, searchTerm])

  const categories = [
    { id: 'all', name: 'Toutes', icon: '⭐' },
    { id: 'cashback', name: 'Cashback', icon: '🏷️' },
    { id: 'missions', name: 'Missions', icon: '📋' },
    { id: 'jobs', name: 'Jobs', icon: '💼' },
    { id: 'saving', name: 'Économiser', icon: '💾' },
    { id: 'passive', name: 'Passif', icon: '📈' },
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
              <Link href="/opportunites" className="text-gray-900 font-semibold">Opportunités</Link>
              <Link href="/pricing" className="text-gray-700 hover:text-gray-900">Tarifs</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Opportunités sélectionnées</h1>
          <p className="text-xl text-gray-600 mb-8">
            {filtered.length} opportunités trouvées • Triées par {sortBy === 'gain' ? 'gain' : 'temps'}
          </p>

          {/* Search Bar */}
          <div className="mb-8">
            <input
              type="text"
              placeholder="🔍 Rechercher une opportunité..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none text-lg"
            />
          </div>

          {/* Filters */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-bold mb-3 text-gray-900">Catégorie</label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-amber-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat.icon} {cat.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-bold mb-3 text-gray-900">Trier par</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:outline-none"
              >
                <option value="gain">Gain estimé (plus élevé)</option>
                <option value="time">Temps requis (plus court)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Opportunities Grid */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block">
                <div className="animate-spin">⏳</div>
                <p className="text-gray-600 mt-4">Chargement des opportunités...</p>
              </div>
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {filtered.map((opp) => (
                <div key={opp.id} className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden card-hover">
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-gray-50 to-amber-50 p-6 border-b border-gray-200">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-sm bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-bold">
                        {opp.category}
                      </span>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-amber-600">{opp.gain_estimate}€</div>
                        <div className="text-xs text-gray-600">à gagner</div>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-2 text-gray-900">{opp.title}</h3>
                    <p className="text-gray-600 text-sm mb-6">{opp.description}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                      <div className="text-center">
                        <div className="text-xl">⏱️</div>
                        <div className="text-sm font-semibold text-gray-900">{opp.time_estimate}</div>
                        <div className="text-xs text-gray-600">temps</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl">📊</div>
                        <div className="text-sm font-semibold text-gray-900">{opp.difficulty}</div>
                        <div className="text-xs text-gray-600">difficulté</div>
                      </div>
                    </div>

                    {/* Source */}
                    <div className="mb-6">
                      <p className="text-xs text-gray-600 mb-2">Source</p>
                      <p className="text-sm font-semibold text-gray-900">{opp.source_name}</p>
                    </div>

                    {/* CTA Button */}
                    <a
                      href={opp.affiliate_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full block text-center bg-gradient-to-r from-gray-900 to-gray-800 text-white py-3 rounded-lg hover:shadow-lg transition-all font-bold"
                    >
                      Voir l'offre →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl text-gray-600">Aucune opportunité trouvée</p>
              <p className="text-gray-500 mt-2">Essayez une autre recherche ou catégorie</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-4">© 2025 GagneMalin. Tous droits réservés.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-white">Conditions</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
