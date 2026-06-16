'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Reuniao } from '@/lib/types'

export default function ReunioesPage() {
  const [reunioes, setReunioes] = useState<Reuniao[]>([])
  const [loading, setLoading]   = useState(true)
  const [creating, setCreating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ data: new Date().toISOString().split('T')[0], tipo: 'review', conteudo: '' })

  async function load() {
    setLoading(true)
    const { data } = await supabase.from('reunioes').select('*').order('data', { ascending: false })
    setReunioes((data ?? []) as Reuniao[])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function save() {
    if (!form.conteudo.trim()) return
    if (editingId) {
      const { data } = await supabase.from('reunioes').update({ ...form, updated_at: new Date().toISOString() }).eq('id', editingId).select().single()
      if (data) setReunioes(prev => prev.map(r => r.id === editingId ? data as Reuniao : r))
      setEditingId(null)
    } else {
      const { data } = await supabase.from('reunioes').insert(form).select().single()
      if (data) setReunioes(prev => [data as Reuniao, ...prev])
    }
    setForm({ data: new Date().toISOString().split('T')[0], tipo: 'review', conteudo: '' })
    setCreating(false)
  }

  async function deleteReuniaoItem(id: string) {
    setReunioes(prev => prev.filter(r => r.id !== id))
    await supabase.from('reunioes').delete().eq('id', id)
  }

  function startEdit(r: Reuniao) {
    setForm({ data: r.data, tipo: r.tipo, conteudo: r.conteudo })
    setEditingId(r.id)
    setCreating(true)
  }

  const tipoLabel: Record<string, string> = {
    review: '📋 Review Semanal',
    kickoff: '🚀 Kickoff',
    planejamento: '🗓️ Planejamento',
    retrospectiva: '🔍 Retrospectiva',
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Reuniões & Sprints</h1>
          <p className="text-neutral-500 text-sm mt-1">Registro de reviews, kickoffs e planejamentos</p>
        </div>
        {!creating && (
          <button onClick={() => setCreating(true)} className="btn-primary">+ Nova</button>
        )}
      </div>

      {creating && (
        <div className="card space-y-3">
          <h3 className="font-semibold text-white text-sm">{editingId ? 'Editar' : 'Nova'} Reunião</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-neutral-400 mb-1 block">Data</label>
              <input type="date" className="input" value={form.data} onChange={e => setForm(p => ({ ...p, data: e.target.value }))} />
            </div>
            <div>
              <label className="text-xs text-neutral-400 mb-1 block">Tipo</label>
              <select className="select w-full" value={form.tipo} onChange={e => setForm(p => ({ ...p, tipo: e.target.value }))}>
                <option value="review">Review Semanal</option>
                <option value="kickoff">Kickoff</option>
                <option value="planejamento">Planejamento</option>
                <option value="retrospectiva">Retrospectiva</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-neutral-400 mb-1 block">Conteúdo (markdown suportado)</label>
            <textarea
              autoFocus
              className="input min-h-[200px] resize-y font-mono text-xs"
              placeholder={`## O que foi feito\n- [x] Tarefa concluída\n\n## Prioridades da próxima semana\n1. ...`}
              value={form.conteudo}
              onChange={e => setForm(p => ({ ...p, conteudo: e.target.value }))}
            />
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="btn-primary">Salvar</button>
            <button onClick={() => { setCreating(false); setEditingId(null); setForm({ data: new Date().toISOString().split('T')[0], tipo: 'review', conteudo: '' }) }} className="btn-ghost">Cancelar</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-neutral-500 text-sm text-center py-8">Carregando...</div>
      ) : reunioes.length === 0 ? (
        <div className="text-neutral-500 text-sm text-center py-8">Nenhuma reunião registrada. Crie a primeira!</div>
      ) : (
        <div className="space-y-3">
          {reunioes.map(r => (
            <div key={r.id} className="card group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs text-neutral-500 font-medium">
                    {new Date(r.data + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                  <h3 className="text-white font-semibold mt-0.5">{tipoLabel[r.tipo] ?? r.tipo}</h3>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => startEdit(r)} className="btn-ghost text-xs">Editar</button>
                  <button onClick={() => deleteReuniaoItem(r.id)} className="text-neutral-600 hover:text-red-400 text-xs px-2 py-1 transition-colors">✕</button>
                </div>
              </div>
              <pre className="text-sm text-neutral-300 whitespace-pre-wrap font-sans leading-relaxed">
                {r.conteudo || <span className="text-neutral-600 italic">Sem conteúdo</span>}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
