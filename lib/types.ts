export type StatusSemaforo = 'ok' | 'atencao' | 'critico'
export type Prioridade     = 'alta' | 'media' | 'baixa'
export type StatusTarefa   = 'pendente' | 'em_andamento' | 'concluido'
export type SeveridadeBug  = 'alta' | 'media' | 'baixa'
export type StatusBug      = 'aberto' | 'investigando' | 'resolvido'

export type Area =
  | 'produto' | 'tech' | 'dados_ia' | 'marketing'
  | 'financeiro' | 'juridico' | 'operacoes'

export interface StatusArea {
  area: Area
  status: StatusSemaforo
  updated_at: string
}

export interface Tarefa {
  id: string
  area: Area
  titulo: string
  prioridade: Prioridade
  status: StatusTarefa
  created_at: string
  updated_at: string
}

export interface Bug {
  id: number
  descricao: string
  severidade: SeveridadeBug
  status: StatusBug
  created_at: string
  resolved_at: string | null
}

export interface Reuniao {
  id: string
  data: string
  tipo: string
  conteudo: string
  created_at: string
  updated_at: string
}

export interface Decisao {
  id: string
  area: Area
  decisao: string
  motivo: string
  impacto: string
  data: string
  created_at: string
}

export interface Nota {
  area: string
  conteudo: string
  updated_at: string
}

// Supabase DB type map (simplified)
export type Database = {
  public: {
    Tables: {
      status_areas: { Row: StatusArea; Insert: Omit<StatusArea, 'updated_at'>; Update: Partial<StatusArea> }
      tarefas:      { Row: Tarefa;    Insert: Omit<Tarefa, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Tarefa> }
      bugs:         { Row: Bug;       Insert: Omit<Bug, 'id' | 'created_at' | 'resolved_at'>; Update: Partial<Bug> }
      reunioes:     { Row: Reuniao;   Insert: Omit<Reuniao, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Reuniao> }
      decisoes:     { Row: Decisao;   Insert: Omit<Decisao, 'id' | 'created_at'>; Update: Partial<Decisao> }
      notas:        { Row: Nota;      Insert: Nota; Update: Partial<Nota> }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
  }
}
