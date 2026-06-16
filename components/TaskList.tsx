'use client'
import { useState, useTransition } from 'react'
import { supabase } from '@/lib/supabase'
import { PRIORIDADE_CONFIG } from '@/lib/constants'
import type { Tarefa, StatusTarefa, Prioridade, Area } from '@/lib/types'

interface Props {
  tarefas: Tarefa[]
  area?: Area
  showArea?: boolean
  areaLabel?: (a: Area) => string
}

export default function TaskList({ tarefas, area, showArea = false, areaLabel }: Props) {
  const [items, setItems] = useState(tarefas)
  const [adding, setAdding] = useState(false)
  const [novoTitulo, setNovoTitulo] = useState('')
  const [novaPrioridade, setNovaPrioridade] = useState<Prioridade>('media')
  const [, startTransition] = useTransition()

  async function toggleStatus(id: string, current: StatusTarefa) {
    const next: StatusTarefa = current === 'pendente' ? 'em_andamento'
      : current === 'em_andamento' ? 'concluido' : 'pendente'
    setItems(prev => prev.map(t => t.id === id ? { ...t, status: next } : t))
    startTransition(async () => {
      await supabase.from('tarefas').update({ status: next, updated_at: new Date().toISOString() }).eq('id', id)
    })
  }

  async function addTarefa() {
    if (!novoTitulo.trim() || !area) return
    const insert = { area, titulo: novoTitulo.trim(), prioridade: novaPrioridade, status: 'pendente' as StatusTarefa }
    const { data } = await supabase.from('tarefas').insert(insert).select().single()
    if (data) setItems(prev => [...prev, data as Tarefa])
    setNovoTitulo('')
    setAdding(false)
  }

  async function deleteTarefa(id: string) {
    setItems(prev => prev.filter(t => t.id !== id))
    startTransition(async () => { await supabase.from('tarefas').delete().eq('id', id) })
  }

  const pending    = items.filter(t => t.status === 'pendente')
  const inProgress = items.filter(t => t.status === 'em_andamento')
  const done       = items.filter(t => t.status === 'concluido')

  const statusIcon = (s: StatusTarefa) =>
    s === 'concluido' ? '✅' : s === 'em_andamento' ? '🔄' : '⬜'

  const statusLabel = (s: StatusTarefa) =>
    s === 'concluido' ? 'Concluído' : s === 'em_andamento' ? 'Em andamento' : 'Pendente'

  function Row({ t }: { t: Tarefa }) {
    const pc = PRIORIDADE_CONFIG[t.prioridade]
    return (
      <div className="flex items-start gap-3 py-2.5 border-b border-neutral-800 last:border-0 group">
        <button
          onClick={() => toggleStatus(t.id, t.status)}
          title={statusLabel(t.status)}
          className="mt-0.5 text-base shrink-0 hover:scale-110 transition-transform"
        >
          {statusIcon(t.status)}
        </button>
        <div className="flex-1 min-w-0">
          <span className={`text-sm ${t.status === 'concluido' ? 'line-through text-neutral-500' : 'text-white'}`}>
            {t.titulo}
          </span>
          {showArea && areaLabel && (
            <span className="ml-2 text-xs text-neutral-500">{areaLabel(t.area as Area)}</span>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-xs font-medium ${pc.color} hidden sm:block`}>{pc.label}</span>
          <div className={`w-2 h-2 rounded-full ${pc.dot}`} />
          <button
            onClick={() => deleteTarefa(t.id)}
            className="text-neutral-700 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-xs"
          >✕</button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Active */}
      {inProgress.length > 0 && (
        <div className="mb-3">
          <p className="text-xs text-yellow-500 font-semibold uppercase tracking-wider mb-1">Em andamento</p>
          {inProgress.map(t => <Row key={t.id} t={t} />)}
        </div>
      )}

      {/* Pending */}
      {pending.length > 0 && (
        <div className="mb-3">
          {inProgress.length > 0 && <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mb-1">Pendentes</p>}
          {pending.map(t => <Row key={t.id} t={t} />)}
        </div>
      )}

      {/* Done */}
      {done.length > 0 && (
        <details className="mt-2">
          <summary className="text-xs text-neutral-600 cursor-pointer hover:text-neutral-400 select-none">
            {done.length} concluída{done.length > 1 ? 's' : ''} ▾
          </summary>
          <div className="mt-1">
            {done.map(t => <Row key={t.id} t={t} />)}
          </div>
        </details>
      )}

      {items.length === 0 && !adding && (
        <p className="text-neutral-600 text-sm py-2">Nenhuma tarefa. Adicione a primeira.</p>
      )}

      {/* Add form */}
      {area && (
        adding ? (
          <div className="mt-3 flex flex-col gap-2">
            <input
              autoFocus
              className="input"
              placeholder="Título da tarefa..."
              value={novoTitulo}
              onChange={e => setNovoTitulo(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addTarefa()}
            />
            <div className="flex items-center gap-2">
              <select
                className="select text-xs"
                value={novaPrioridade}
                onChange={e => setNovaPrioridade(e.target.value as Prioridade)}
              >
                <option value="alta">🔴 Alta</option>
                <option value="media">🟡 Média</option>
                <option value="baixa">🟢 Baixa</option>
              </select>
              <button onClick={addTarefa} className="btn-primary text-xs">Adicionar</button>
              <button onClick={() => setAdding(false)} className="btn-ghost text-xs">Cancelar</button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="mt-3 text-xs text-neutral-500 hover:text-brand-500 transition-colors flex items-center gap-1"
          >
            + Nova tarefa
          </button>
        )
      )}
    </div>
  )
}
