'use client'
import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import TaskList from '@/components/TaskList'
import { AREAS, AREA_MAP } from '@/lib/constants'
import type { Tarefa, Area } from '@/lib/types'

export default function TarefasPage() {
  const params    = useSearchParams()
  const areaParam = params.get('area') as Area | null
  const [area, setArea]       = useState<Area | 'todas'>(areaParam ?? 'todas')
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    let q = supabase.from('tarefas').select('*').order('prioridade').order('created_at')
    if (area !== 'todas') q = q.eq('area', area)
    const { data } = await q
    setTarefas((data ?? []) as Tarefa[])
    setLoading(false)
  }, [area])

  useEffect(() => { load() }, [load])

  const byArea = area === 'todas'
    ? AREAS.map(a => ({ ...a, items: tarefas.filter(t => t.area === a.id) }))
    : [{ ...AREA_MAP[area], items: tarefas }]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Tarefas</h1>
        <p className="text-neutral-500 text-sm mt-1">Backlog unificado de todas as áreas</p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setArea('todas')}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${area === 'todas' ? 'bg-brand-500 text-black' : 'bg-neutral-800 text-neutral-400 hover:text-white'}`}
        >
          Todas
        </button>
        {AREAS.map(a => (
          <button
            key={a.id}
            onClick={() => setArea(a.id)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${area === a.id ? 'bg-brand-500 text-black' : 'bg-neutral-800 text-neutral-400 hover:text-white'}`}
          >
            {a.emoji} {a.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-neutral-500 text-sm py-8 text-center">Carregando...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {byArea.map(a => (
            <div key={a.id} className="card">
              <h2 className="font-bold text-white mb-4">{a.emoji} {a.label}</h2>
              <TaskList
                tarefas={a.items}
                area={a.id as Area}
                areaLabel={id => AREA_MAP[id as Area]?.label ?? id}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
