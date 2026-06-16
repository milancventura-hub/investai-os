import { supabase } from '@/lib/supabase'
import StatusCard from '@/components/StatusCard'
import TaskList from '@/components/TaskList'
import { AREAS, AREA_MAP } from '@/lib/constants'
import Link from 'next/link'
import type { StatusArea, Tarefa, Area } from '@/lib/types'

export const revalidate = 0

async function getData() {
  const [statusRes, tarefasRes, bugsRes] = await Promise.all([
    supabase.from('status_areas').select('*'),
    supabase.from('tarefas').select('*').neq('status', 'concluido').order('prioridade', { ascending: false }),
    supabase.from('bugs').select('*').neq('status', 'resolvido'),
  ])
  return {
    statuses: (statusRes.data ?? []) as StatusArea[],
    tarefas:  (tarefasRes.data ?? []) as Tarefa[],
    bugsAbertos: bugsRes.data?.length ?? 0,
  }
}

export default async function Dashboard() {
  const { statuses, tarefas, bugsAbertos } = await getData()

  const totalPendente   = tarefas.filter(t => t.status === 'pendente').length
  const totalAndamento  = tarefas.filter(t => t.status === 'em_andamento').length
  const totalAlta       = tarefas.filter(t => t.prioridade === 'alta').length

  const tarefasPorArea = AREAS.map(a => ({
    ...a,
    items: tarefas.filter(t => t.area === a.id).slice(0, 5),
    total: tarefas.filter(t => t.area === a.id).length,
  }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white">Dashboard</h1>
        <p className="text-neutral-500 text-sm mt-1">
          {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Tarefas pendentes', value: totalPendente,  color: 'text-white' },
          { label: 'Em andamento',      value: totalAndamento, color: 'text-yellow-400' },
          { label: 'Alta prioridade',   value: totalAlta,      color: 'text-red-400' },
          { label: 'Bugs abertos',      value: bugsAbertos,    color: 'text-orange-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card text-center">
            <div className={`text-3xl font-black ${color}`}>{value}</div>
            <div className="text-xs text-neutral-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Status semaphore */}
      <StatusCard statuses={statuses} />

      {/* Quick backlog por área */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-white">Backlog por Área</h2>
          <Link href="/tarefas" className="text-xs text-brand-500 hover:underline">Ver todas →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tarefasPorArea.filter(a => a.total > 0 || true).map(area => (
            <div key={area.id} className="card">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-white text-sm">{area.emoji} {area.label}</h3>
                {area.total > 5 && (
                  <Link href={`/tarefas?area=${area.id}`} className="text-xs text-neutral-500 hover:text-brand-500">
                    +{area.total - 5} mais
                  </Link>
                )}
              </div>
              <TaskList
                tarefas={area.items}
                area={area.id as Area}
                areaLabel={a => AREA_MAP[a]?.label ?? a}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
