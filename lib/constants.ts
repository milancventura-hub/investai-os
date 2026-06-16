import type { Area } from './types'

export const AREAS: { id: Area; label: string; emoji: string }[] = [
  { id: 'produto',    label: 'Produto',    emoji: '📱' },
  { id: 'tech',       label: 'Tecnologia', emoji: '⚙️' },
  { id: 'dados_ia',   label: 'Dados & IA', emoji: '🤖' },
  { id: 'marketing',  label: 'Marketing',  emoji: '📣' },
  { id: 'financeiro', label: 'Financeiro', emoji: '💰' },
  { id: 'juridico',   label: 'Jurídico',   emoji: '⚖️' },
  { id: 'operacoes',  label: 'Operações',  emoji: '🔧' },
]

export const AREA_MAP = Object.fromEntries(AREAS.map(a => [a.id, a])) as Record<Area, typeof AREAS[0]>

export const STATUS_CONFIG = {
  ok:      { label: 'OK',      color: 'bg-green-500',  text: 'text-green-700',  bg: 'bg-green-50',  border: 'border-green-200', emoji: '🟢' },
  atencao: { label: 'Atenção', color: 'bg-yellow-400', text: 'text-yellow-700', bg: 'bg-yellow-50', border: 'border-yellow-200', emoji: '🟡' },
  critico: { label: 'Crítico', color: 'bg-red-500',    text: 'text-red-700',    bg: 'bg-red-50',    border: 'border-red-200',    emoji: '🔴' },
}

export const PRIORIDADE_CONFIG = {
  alta:  { label: 'Alta',  color: 'text-red-600',    dot: 'bg-red-500'    },
  media: { label: 'Média', color: 'text-yellow-600', dot: 'bg-yellow-400' },
  baixa: { label: 'Baixa', color: 'text-gray-400',   dot: 'bg-gray-300'   },
}

export const NAV_ITEMS = [
  { href: '/',           label: 'Dashboard' },
  { href: '/tarefas',    label: 'Tarefas'   },
  { href: '/reunioes',   label: 'Reuniões'  },
  { href: '/bugs',       label: 'Bugs'      },
]
