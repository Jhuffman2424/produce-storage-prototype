import React, { useState } from 'react'

const SUPERPOWERS = [
  {
    id: 'weather',
    icon: '🌦',
    name: 'Weather Intelligence',
    tagline: 'Optimize storage conditions based on live forecasts',
    description: 'Auto-adjust temperature and humidity alerts when weather events are predicted near your facilities.',
    category: 'Operations',
    status: 'available',
  },
  {
    id: 'barcode',
    icon: '📷',
    name: 'Barcode & QR Scanner',
    tagline: 'Update inventory in seconds with your camera',
    description: 'Scan pallets, crates, or individual units to instantly record receipts, outputs, and adjustments.',
    category: 'Efficiency',
    status: 'active',
  },
  {
    id: 'supplier',
    icon: '🤝',
    name: 'Supplier Connect',
    tagline: 'Direct EDI integration with your suppliers',
    description: 'Receive purchase orders, advance ship notices, and invoices automatically from 200+ produce suppliers.',
    category: 'Integrations',
    status: 'available',
  },
  {
    id: 'ai-expiry',
    icon: '🧠',
    name: 'Predictive Expiry AI',
    tagline: 'Know what will spoil before it spoils',
    description: 'Machine-learning model trained on temperature logs, humidity, and historical loss data to predict shelf life within ±1 day.',
    category: 'Analytics',
    status: 'available',
  },
  {
    id: 'multi-location',
    icon: '🏭',
    name: 'Multi-Location',
    tagline: 'Manage all your storage facilities in one view',
    description: 'Add unlimited warehouses, cold rooms, and distribution centers. Transfer stock between locations with full audit trail.',
    category: 'Operations',
    status: 'coming_soon',
  },
  {
    id: 'auto-reorder',
    icon: '🔄',
    name: 'Auto-Reorder',
    tagline: 'Never run out of stock again',
    description: 'Set minimum quantity thresholds and let the system send purchase requests to your preferred suppliers automatically.',
    category: 'Efficiency',
    status: 'available',
  },
  {
    id: 'smart-alerts',
    icon: '🔔',
    name: 'Smart Alerts',
    tagline: 'Custom notifications for every scenario',
    description: 'Build rule-based alerts with conditions like "qty drops below X" or "temp exceeds Y" and deliver them via SMS, email, or Slack.',
    category: 'Operations',
    status: 'active',
  },
  {
    id: 'analytics-pro',
    icon: '📊',
    name: 'Analytics Pro',
    tagline: 'Deep insights into waste, throughput, and cost',
    description: 'Advanced dashboards with loss rate analysis, storage cost per unit, and exportable reports for compliance audits.',
    category: 'Analytics',
    status: 'coming_soon',
  },
  {
    id: 'mobile',
    icon: '📱',
    name: 'Mobile App',
    tagline: 'Full warehouse control from your pocket',
    description: 'Native iOS and Android apps for field workers. Works offline and syncs when connectivity is restored.',
    category: 'Efficiency',
    status: 'coming_soon',
  },
]

const CATEGORIES = ['All', 'Operations', 'Efficiency', 'Analytics', 'Integrations']

const STATUS_META = {
  active:      { label: 'Active',       cls: 'badge-ok' },
  available:   { label: 'Available',    cls: 'border-gray-700 text-gray-300' },
  coming_soon: { label: 'Coming Soon',  cls: 'border-gray-700 text-gray-500' },
}

export function Marketplace() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [installed, setInstalled] = useState(() => new Set(SUPERPOWERS.filter(s => s.status === 'active').map(s => s.id)))

  const visible = activeCategory === 'All'
    ? SUPERPOWERS
    : SUPERPOWERS.filter(s => s.category === activeCategory)

  function toggle(id) {
    const sp = SUPERPOWERS.find(s => s.id === id)
    if (sp.status === 'coming_soon') return
    setInstalled(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const activeCount = installed.size

  return (
    <div className="py-2">
      <div className="flex items-end justify-between mb-5">
        <div>
          <h2 className="text-xl font-semibold tracking-wide">Superpowers Marketplace</h2>
          <p className="text-sm text-gray-400 mt-0.5">Extend your produce storage with plug-in capabilities</p>
        </div>
        <span className="badge badge-ok text-sm px-3 py-1">{activeCount} active</span>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium border transition-colors ${
              activeCategory === cat
                ? 'bg-accent text-gray-900 border-accent'
                : 'bg-panel border-gray-700 text-gray-300 hover:border-gray-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map(sp => {
          const isOn = installed.has(sp.id)
          const meta = STATUS_META[sp.status]
          const comingSoon = sp.status === 'coming_soon'
          return (
            <div
              key={sp.id}
              className={`card flex flex-col gap-3 transition-opacity ${comingSoon ? 'opacity-60' : ''}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{sp.icon}</span>
                  <div>
                    <div className="font-semibold text-sm leading-tight">{sp.name}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{sp.category}</div>
                  </div>
                </div>
                <span className={`badge ${meta.cls} shrink-0`}>{meta.label}</span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">{sp.description}</p>

              <div className="mt-auto pt-1">
                <button
                  disabled={comingSoon}
                  onClick={() => toggle(sp.id)}
                  className={`w-full rounded-xl px-3 py-2 text-sm font-semibold border transition-colors ${
                    comingSoon
                      ? 'border-gray-700 text-gray-600 cursor-not-allowed'
                      : isOn
                      ? 'border-emerald-700 text-emerald-300 bg-emerald-900/20 hover:bg-emerald-900/40'
                      : 'border-accent text-accent hover:bg-accent/10'
                  }`}
                >
                  {comingSoon ? 'Coming Soon' : isOn ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
