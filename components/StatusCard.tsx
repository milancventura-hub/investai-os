'use client'
import { useState, useTransition } from 'react'
import { supabase } from '@/lib/supabase'
import { AREAS, STATUS_CONFIG } from '@/lib/constants'
import type { StatusArea, StatusSemaforo } from '@/lib/types'

const OPTIONS: StatusSemaforo[] = ['ok', 'atencao', 'critico']

export default function StatusCard({ statuses }: { statuses: StatusArea[] }) {
  const [local, setLocal] = useState(statuses)
  const [, startTransition] = useTransition()

  const getStatus = (area: string) =>
    local.find(s => s.area === area)?.status ?? 'atencao'

  async function toggleStatus(area: string, current: StatusSemaforo) {
    const next = OPTIONS[(OPTIONS.indexOf(current) + 1) % OPTIONS.length]
    setLocal(prev => prev.map(s => s.area === area ? { ...s, status: next } : s))
    startTransition(async () => {
      await supabase
        .from('status_areas')
        .upsert({ area, status: next, updated_at: new Date().toISOString() })
    })
  }

  return (
    <div className="card">
      <h2 className="font-bold text-white mb-4 text-sm uppercase tracking-wider text-neutral-400">Status por Área</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {AREAS.map(({ id, label, emoji }) => {
          const s = getStatus(id)
          const cfg = STATUS_CONFIG[s]
          return (
            <button
              key={id}
              onClick={() => toggleStatus(id, s)}
              title="Clique para alternar status"
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg border transition-colors cursor-pointer hover:opacity-80 text-left ${cfg.border} ${cfg.bg.replace('bg-', 'bg-opacity-10 bg-')} bg-neutral-800`}
            >
              <span className="text-sm text-white font-medium">{emoji} {label}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.color} text-black`}>
                {cfg.emoji} {cfg.label}
              </span>
            </button>
          )
        })}
      </div>
      <p className="text-xs text-neutral-600 mt-3">Clique em qualquer área para alternar o status. Salvo automaticamente.</p>
    </div>
  )
}
