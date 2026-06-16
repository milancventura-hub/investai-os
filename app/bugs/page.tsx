'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Bug, SeveridadeBug, StatusBug } from '@/lib/types'

const SEV_COLOR: Record<SeveridadeBug, string> = {
  alta:  'text-red-400 bg-red-900/30 border-red-800',
  media: 'text-yellow-400 bg-yellow-900/30 border-yellow-800',
  baixa: 'text-neutral-400 bg-neutral-800 border-neutral-700',
}

const STATUS_ICON: Record<StatusBug, string> = {
  aberto:       '🔴',
  investigando: '🟡',
  resolvido:    '🟢',
}

export default function BugsPage() {
  const [bugs, setBugs]       = useState<Bug[]>([])
  const [loading, setLoading] = useState(true)
  const [adding, setAdding]   = useState(false)
  const [desc, setDesc]       = useState('')
  const [sev, setSev]         = useState<SeveridadeBug>('media')

  async function load() {
    setLoading(true)
    const { data } = await supabase.from('bugs').select('*').order('created_at', { ascending: false })
    setBugs((data ?? []) as Bug[])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function addBug() {
    if (!desc.trim()) return
    const { data } = await supabase
      .from('bugs')
      .insert({ descricao: desc.trim(), severidade: sev, status: 'aberto' })
      .select().single()
    if (data) setBugs(prev => [data as Bug, ...prev])
    setDesc(''); setAdding(false)
  }

  async function nextStatus(bug: Bug) {
    const order: StatusBug[] = ['aberto', 'investigando', 'resolvido']
    const next = order[(order.indexOf(bug.status) + 1) % order.length]
    const update: Partial<Bug> = { status: next }
    if (next === 'resolvido') update.resolved_at = new Date().toISOString()
    setBugs(prev => prev.map(b => b.id === bug.id ? { ...b, ...update } : b))
    await supabase.from('bugs').update(update).eq('id', bug.id)
  }

  async function deleteBug(id: number) {
    setBugs(prev => prev.filter(b => b.id !== id))
    await supabase.from('bugs').delete().eq('id', id)
  }

  const abertos   = bugs.filter(b => b.status !== 'resolvido')
  const resolvidos = bugs.filter(b => b.status === 'resolvido')

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Bugs</h1>
          <p className="text-neutral-500 text-sm mt-1">{abertos.length} abertos · {resolvidos.length} resolvidos</p>
        </div>
        <button onClick={() => setAdding(true)} className="btn-primary">+ Bug</button>
      </div>

      {adding && (
        <div className="card flex flex-col gap-3">
          <h3 className="font-semibold text-white text-sm">Novo Bug</h3>
          <textarea
            autoFocus
            className="input min-h-[80px] resize-none"
            placeholder="Descreva o bug: tela afetada, passos para reproduzir..."
            value={desc}
            onChange={e => setDesc(e.target.value)}
          />
          <div className="flex items-center gap-2">
            <select className="select text-xs" value={sev} onChange={e => setSev(e.target.value as SeveridadeBug)}>
              <option value="alta">🔴 Alta — bloqueia uso</option>
              <option value="media">🟡 Média — prejudica experiência</option>
              <option value="baixa">🟢 Baixa — cosmético</option>
            </select>
            <button onClick={addBug} className="btn-primary text-xs">Registrar</button>
            <button onClick={() => setAdding(false)} className="btn-ghost text-xs">Cancelar</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-neutral-500 text-sm text-center py-8">Carregando...</div>
      ) : (
        <>
          <div className="card divide-y divide-neutral-800">
            {abertos.length === 0 && (
              <p className="text-neutral-500 text-sm py-4 text-center">Nenhum bug aberto 🎉</p>
            )}
            {abertos.map(bug => (
              <div key={bug.id} className="py-3 flex items-start gap-3 group">
                <button onClick={() => nextStatus(bug)} title="Avançar status" className="text-lg mt-0.5 shrink-0 hover:scale-110 transition-transform">
                  {STATUS_ICON[bug.status]}
                </button>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white">{bug.descricao}</p>
                  <p className="text-xs text-neutral-500 mt-1">
                    {new Date(bug.created_at).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full border font-medium shrink-0 ${SEV_COLOR[bug.severidade]}`}>
                  {bug.severidade}
                </span>
                <button
                  onClick={() => deleteBug(bug.id)}
                  className="text-neutral-700 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity text-xs shrink-0"
                >✕</button>
              </div>
            ))}
          </div>

          {resolvidos.length > 0 && (
            <details>
              <summary className="text-xs text-neutral-600 cursor-pointer hover:text-neutral-400 select-none">
                {resolvidos.length} resolvido{resolvidos.length > 1 ? 's' : ''} ▾
              </summary>
              <div className="card mt-2 divide-y divide-neutral-800">
                {resolvidos.map(bug => (
                  <div key={bug.id} className="py-3 flex items-start gap-3 opacity-50">
                    <span className="text-lg mt-0.5">✅</span>
                    <div className="flex-1">
                      <p className="text-sm text-white line-through">{bug.descricao}</p>
                      <p className="text-xs text-neutral-500 mt-1">
                        Resolvido em {bug.resolved_at ? new Date(bug.resolved_at).toLocaleDateString('pt-BR') : '—'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          )}
        </>
      )}
    </div>
  )
}
