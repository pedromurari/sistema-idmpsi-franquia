export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      franquia_audit_log: {
        Row: {
          acao: string
          ator: string | null
          created_at: string
          dados_antigos: Json | null
          dados_novos: Json | null
          id: number
          registro_id: string
          tabela: string
        }
        Insert: {
          acao: string
          ator?: string | null
          created_at?: string
          dados_antigos?: Json | null
          dados_novos?: Json | null
          id?: never
          registro_id: string
          tabela: string
        }
        Update: {
          acao?: string
          ator?: string | null
          created_at?: string
          dados_antigos?: Json | null
          dados_novos?: Json | null
          id?: never
          registro_id?: string
          tabela?: string
        }
        Relationships: []
      }
      franquia_alunos: {
        Row: {
          cpf: string | null
          created_at: string
          criado_por: string
          data_conclusao_prevista: string | null
          data_matricula: string
          data_nascimento: string | null
          email: string | null
          endereco: string | null
          franquia_id: string
          id: string
          lead_id: string | null
          motivo_status: string | null
          nome: string
          observacoes: string | null
          status: string
          telefone: string | null
          turma_id: string | null
          updated_at: string
          venda_id: string | null
        }
        Insert: {
          cpf?: string | null
          created_at?: string
          criado_por?: string
          data_conclusao_prevista?: string | null
          data_matricula?: string
          data_nascimento?: string | null
          email?: string | null
          endereco?: string | null
          franquia_id: string
          id?: string
          lead_id?: string | null
          motivo_status?: string | null
          nome: string
          observacoes?: string | null
          status?: string
          telefone?: string | null
          turma_id?: string | null
          updated_at?: string
          venda_id?: string | null
        }
        Update: {
          cpf?: string | null
          created_at?: string
          criado_por?: string
          data_conclusao_prevista?: string | null
          data_matricula?: string
          data_nascimento?: string | null
          email?: string | null
          endereco?: string | null
          franquia_id?: string
          id?: string
          lead_id?: string | null
          motivo_status?: string | null
          nome?: string
          observacoes?: string | null
          status?: string
          telefone?: string | null
          turma_id?: string | null
          updated_at?: string
          venda_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "franquia_alunos_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_campanhas: {
        Row: {
          ativo: boolean
          canal_id: string
          created_at: string
          franquia_id: string
          id: string
          nome: string
          oferta: string | null
          tipo: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          canal_id: string
          created_at?: string
          franquia_id: string
          id?: string
          nome: string
          oferta?: string | null
          tipo?: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          canal_id?: string
          created_at?: string
          franquia_id?: string
          id?: string
          nome?: string
          oferta?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_campanhas_canal_id_fkey"
            columns: ["canal_id"]
            isOneToOne: false
            referencedRelation: "franquia_canais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "franquia_campanhas_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_canais: {
        Row: {
          ativo: boolean
          created_at: string
          franquia_id: string | null
          id: string
          nome: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          franquia_id?: string | null
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          franquia_id?: string | null
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_canais_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_captura_rate_limits: {
        Row: {
          chave: string
          envios: number
          janela_inicio: string
        }
        Insert: {
          chave: string
          envios?: number
          janela_inicio?: string
        }
        Update: {
          chave?: string
          envios?: number
          janela_inicio?: string
        }
        Relationships: []
      }
      franquia_dre_lancamentos: {
        Row: {
          categoria: string
          competencia: string
          created_at: string
          criado_por: string | null
          data_liquidacao: string | null
          descricao: string | null
          franquia_id: string
          id: string
          tipo: string
          turma_id: string | null
          updated_at: string
          valor: number
        }
        Insert: {
          categoria: string
          competencia: string
          created_at?: string
          criado_por?: string | null
          data_liquidacao?: string | null
          descricao?: string | null
          franquia_id: string
          id?: string
          tipo: string
          turma_id?: string | null
          updated_at?: string
          valor: number
        }
        Update: {
          categoria?: string
          competencia?: string
          created_at?: string
          criado_por?: string | null
          data_liquidacao?: string | null
          descricao?: string | null
          franquia_id?: string
          id?: string
          tipo?: string
          turma_id?: string | null
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "dre_turma_mesma_unidade"
            columns: ["franquia_id", "turma_id"]
            isOneToOne: false
            referencedRelation: "franquia_turmas"
            referencedColumns: ["franquia_id", "id"]
          },
          {
            foreignKeyName: "franquia_dre_lancamentos_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_evento_inscricoes: {
        Row: {
          created_at: string
          dados_extras: Json
          email: string | null
          evento_id: string
          fbclid: string | null
          gclid: string | null
          id: string
          landing_path: string | null
          nome: string
          referrer_host: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          whatsapp: string
          whatsapp_digitos: string
        }
        Insert: {
          created_at?: string
          dados_extras?: Json
          email?: string | null
          evento_id: string
          fbclid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          nome: string
          referrer_host?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          whatsapp: string
          whatsapp_digitos: string
        }
        Update: {
          created_at?: string
          dados_extras?: Json
          email?: string | null
          evento_id?: string
          fbclid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          nome?: string
          referrer_host?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          whatsapp?: string
          whatsapp_digitos?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_evento_inscricoes_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "franquia_eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_eventos: {
        Row: {
          created_at: string
          id: string
          inicio: string
          inscricoes_abertas: boolean
          local: string | null
          slug: string
          titulo: string
          whatsapp_grupo_url: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          inicio: string
          inscricoes_abertas?: boolean
          local?: string | null
          slug: string
          titulo: string
          whatsapp_grupo_url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          inicio?: string
          inscricoes_abertas?: boolean
          local?: string | null
          slug?: string
          titulo?: string
          whatsapp_grupo_url?: string | null
        }
        Relationships: []
      }
      franquia_expansao_campanhas: {
        Row: {
          cliques: number
          cpl: number | null
          created_at: string
          ctr: number | null
          data: string
          gasto: number
          id: string
          impressoes: number
          leads_count: number
          updated_at: string
        }
        Insert: {
          cliques?: number
          cpl?: number | null
          created_at?: string
          ctr?: number | null
          data?: string
          gasto?: number
          id?: string
          impressoes?: number
          leads_count?: number
          updated_at?: string
        }
        Update: {
          cliques?: number
          cpl?: number | null
          created_at?: string
          ctr?: number | null
          data?: string
          gasto?: number
          id?: string
          impressoes?: number
          leads_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      franquia_expansao_leads: {
        Row: {
          arquivado_em: string | null
          cidade: string | null
          created_at: string
          criado_por: string | null
          dados_extras: Json
          email: string | null
          estado: string | null
          fase: string
          fbclid: string | null
          gclid: string | null
          id: string
          landing_path: string | null
          nome: string
          observacoes: string | null
          origem: string
          origem_id: string | null
          referrer_host: string | null
          responsavel_id: string | null
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          whatsapp: string | null
        }
        Insert: {
          arquivado_em?: string | null
          cidade?: string | null
          created_at?: string
          criado_por?: string | null
          dados_extras?: Json
          email?: string | null
          estado?: string | null
          fase?: string
          fbclid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          nome: string
          observacoes?: string | null
          origem?: string
          origem_id?: string | null
          referrer_host?: string | null
          responsavel_id?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          whatsapp?: string | null
        }
        Update: {
          arquivado_em?: string | null
          cidade?: string | null
          created_at?: string
          criado_por?: string | null
          dados_extras?: Json
          email?: string | null
          estado?: string | null
          fase?: string
          fbclid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          nome?: string
          observacoes?: string | null
          origem?: string
          origem_id?: string | null
          referrer_host?: string | null
          responsavel_id?: string | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "franquia_expansao_leads_responsavel_id_fkey"
            columns: ["responsavel_id"]
            isOneToOne: false
            referencedRelation: "franquia_expansao_responsaveis"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_expansao_mensagens: {
        Row: {
          conteudo: string
          created_at: string
          direcao: string
          evolution_message_id: string | null
          id: string
          lead_id: string
          remetente: string | null
        }
        Insert: {
          conteudo: string
          created_at?: string
          direcao: string
          evolution_message_id?: string | null
          id?: string
          lead_id: string
          remetente?: string | null
        }
        Update: {
          conteudo?: string
          created_at?: string
          direcao?: string
          evolution_message_id?: string | null
          id?: string
          lead_id?: string
          remetente?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "franquia_expansao_mensagens_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "franquia_expansao_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_expansao_responsaveis: {
        Row: {
          ativo: boolean
          created_at: string
          id: string
          nome: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          id?: string
          nome?: string
        }
        Relationships: []
      }
      franquia_lead_atividades: {
        Row: {
          ator: string
          created_at: string
          franquia_id: string
          id: string
          lead_id: string
          nota: string | null
          resultado: string | null
          tipo: string
        }
        Insert: {
          ator?: string
          created_at?: string
          franquia_id: string
          id?: string
          lead_id: string
          nota?: string | null
          resultado?: string | null
          tipo: string
        }
        Update: {
          ator?: string
          created_at?: string
          franquia_id?: string
          id?: string
          lead_id?: string
          nota?: string | null
          resultado?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_lead_atividades_franquia_id_lead_id_fkey"
            columns: ["franquia_id", "lead_id"]
            isOneToOne: false
            referencedRelation: "franquia_leads"
            referencedColumns: ["franquia_id", "id"]
          },
        ]
      }
      franquia_lead_etapas: {
        Row: {
          ator: string | null
          created_at: string
          etapa_anterior: string | null
          etapa_nova: string
          franquia_id: string
          id: number
          lead_id: string
          turma_id: string | null
        }
        Insert: {
          ator?: string | null
          created_at?: string
          etapa_anterior?: string | null
          etapa_nova: string
          franquia_id: string
          id?: never
          lead_id: string
          turma_id?: string | null
        }
        Update: {
          ator?: string | null
          created_at?: string
          etapa_anterior?: string | null
          etapa_nova?: string
          franquia_id?: string
          id?: never
          lead_id?: string
          turma_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "franquia_lead_etapas_franquia_id_lead_id_fkey"
            columns: ["franquia_id", "lead_id"]
            isOneToOne: false
            referencedRelation: "franquia_leads"
            referencedColumns: ["franquia_id", "id"]
          },
          {
            foreignKeyName: "franquia_lead_etapas_franquia_id_turma_id_fkey"
            columns: ["franquia_id", "turma_id"]
            isOneToOne: false
            referencedRelation: "franquia_turmas"
            referencedColumns: ["franquia_id", "id"]
          },
        ]
      }
      franquia_leads: {
        Row: {
          bolsa_percentual: number
          campanha_id: string | null
          canal_id: string | null
          created_at: string
          criado_por: string
          desconto_percentual: number
          email: string | null
          etapa: string
          franquia_id: string
          id: string
          motivo_perda: string | null
          nome: string
          observacoes: string | null
          origem: string | null
          proxima_acao: string | null
          proxima_acao_em: string | null
          score: number | null
          telefone: string | null
          turma_id: string | null
          updated_at: string
          vendedor_id: string | null
        }
        Insert: {
          bolsa_percentual?: number
          campanha_id?: string | null
          canal_id?: string | null
          created_at?: string
          criado_por?: string
          desconto_percentual?: number
          email?: string | null
          etapa?: string
          franquia_id: string
          id?: string
          motivo_perda?: string | null
          nome: string
          observacoes?: string | null
          origem?: string | null
          proxima_acao?: string | null
          proxima_acao_em?: string | null
          score?: number | null
          telefone?: string | null
          turma_id?: string | null
          updated_at?: string
          vendedor_id?: string | null
        }
        Update: {
          bolsa_percentual?: number
          campanha_id?: string | null
          canal_id?: string | null
          created_at?: string
          criado_por?: string
          desconto_percentual?: number
          email?: string | null
          etapa?: string
          franquia_id?: string
          id?: string
          motivo_perda?: string | null
          nome?: string
          observacoes?: string | null
          origem?: string | null
          proxima_acao?: string | null
          proxima_acao_em?: string | null
          score?: number | null
          telefone?: string | null
          turma_id?: string | null
          updated_at?: string
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "franquia_leads_campanha_mesma_unidade"
            columns: ["franquia_id", "campanha_id"]
            isOneToOne: false
            referencedRelation: "franquia_campanhas"
            referencedColumns: ["franquia_id", "id"]
          },
          {
            foreignKeyName: "franquia_leads_canal_id_fkey"
            columns: ["canal_id"]
            isOneToOne: false
            referencedRelation: "franquia_canais"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "franquia_leads_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "franquia_leads_franquia_id_turma_id_fkey"
            columns: ["franquia_id", "turma_id"]
            isOneToOne: false
            referencedRelation: "franquia_turmas"
            referencedColumns: ["franquia_id", "id"]
          },
        ]
      }
      franquia_metas_turma: {
        Row: {
          competencia: string
          created_at: string
          franquia_id: string
          id: string
          meta_matriculas: number
          turma_id: string
          updated_at: string
        }
        Insert: {
          competencia: string
          created_at?: string
          franquia_id: string
          id?: string
          meta_matriculas: number
          turma_id: string
          updated_at?: string
        }
        Update: {
          competencia?: string
          created_at?: string
          franquia_id?: string
          id?: string
          meta_matriculas?: number
          turma_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_metas_turma_franquia_id_turma_id_fkey"
            columns: ["franquia_id", "turma_id"]
            isOneToOne: false
            referencedRelation: "franquia_turmas"
            referencedColumns: ["franquia_id", "id"]
          },
        ]
      }
      franquia_notas_fiscais: {
        Row: {
          competencia: string
          created_at: string
          data_emissao: string | null
          franquia_id: string
          id: string
          link_pdf: string | null
          numero: string | null
          solicitado_por: string | null
          status: string
          updated_at: string
          valor: number
        }
        Insert: {
          competencia: string
          created_at?: string
          data_emissao?: string | null
          franquia_id: string
          id?: string
          link_pdf?: string | null
          numero?: string | null
          solicitado_por?: string | null
          status?: string
          updated_at?: string
          valor: number
        }
        Update: {
          competencia?: string
          created_at?: string
          data_emissao?: string | null
          franquia_id?: string
          id?: string
          link_pdf?: string | null
          numero?: string | null
          solicitado_por?: string | null
          status?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "franquia_notas_fiscais_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_profiles: {
        Row: {
          ativo: boolean
          created_at: string
          email: string
          franquia_id: string | null
          id: string
          nome: string
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          email: string
          franquia_id?: string | null
          id: string
          nome: string
        }
        Update: {
          ativo?: boolean
          created_at?: string
          email?: string
          franquia_id?: string | null
          id?: string
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_profiles_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_royalties_regras: {
        Row: {
          base: string
          competencia: string
          created_at: string
          franquia_id: string
          id: string
          percentual: number
          updated_at: string
        }
        Insert: {
          base: string
          competencia: string
          created_at?: string
          franquia_id: string
          id?: string
          percentual: number
          updated_at?: string
        }
        Update: {
          base?: string
          competencia?: string
          created_at?: string
          franquia_id?: string
          id?: string
          percentual?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_royalties_regras_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_royalties_fechamento: {
        Row: {
          base: string
          competencia: string
          created_at: string
          fechado_em: string
          fechado_por: string
          franquia_id: string
          id: string
          observacoes: string | null
          pago_em: string | null
          percentual_aplicado: number
          receita_base: number
          status: string
          updated_at: string
          valor_royalties: number
        }
        Insert: {
          base: string
          competencia: string
          created_at?: string
          fechado_em?: string
          fechado_por: string
          franquia_id: string
          id?: string
          observacoes?: string | null
          pago_em?: string | null
          percentual_aplicado: number
          receita_base: number
          status?: string
          updated_at?: string
          valor_royalties: number
        }
        Update: {
          base?: string
          competencia?: string
          created_at?: string
          fechado_em?: string
          fechado_por?: string
          franquia_id?: string
          id?: string
          observacoes?: string | null
          pago_em?: string | null
          percentual_aplicado?: number
          receita_base?: number
          status?: string
          updated_at?: string
          valor_royalties?: number
        }
        Relationships: [
          {
            foreignKeyName: "franquia_royalties_fechamento_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_social_copies: {
        Row: {
          briefing: string
          chamada_acao: string
          created_at: string
          criado_por: string
          id: string
          observacoes: string
          prazo: string | null
          referencia_url: string | null
          status: string
          texto_anuncio: string
          titulo: string
          updated_at: string
        }
        Insert: {
          briefing?: string
          chamada_acao?: string
          created_at?: string
          criado_por?: string
          id?: string
          observacoes?: string
          prazo?: string | null
          referencia_url?: string | null
          status?: string
          texto_anuncio?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          briefing?: string
          chamada_acao?: string
          created_at?: string
          criado_por?: string
          id?: string
          observacoes?: string
          prazo?: string | null
          referencia_url?: string | null
          status?: string
          texto_anuncio?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      franquia_social_posts: {
        Row: {
          categoria: string
          created_at: string
          criado_por: string
          data_publicacao: string | null
          escopo: string
          franquia_id: string | null
          hora_publicacao: string | null
          id: string
          legenda: string
          legenda_shorts: string
          media_url: string | null
          observacoes: string
          status: string
          tipo: string
          titulo: string
          titulo_shorts: string
          updated_at: string
        }
        Insert: {
          categoria?: string
          created_at?: string
          criado_por?: string
          data_publicacao?: string | null
          escopo: string
          franquia_id?: string | null
          hora_publicacao?: string | null
          id?: string
          legenda?: string
          legenda_shorts?: string
          media_url?: string | null
          observacoes?: string
          status?: string
          tipo?: string
          titulo: string
          titulo_shorts?: string
          updated_at?: string
        }
        Update: {
          categoria?: string
          created_at?: string
          criado_por?: string
          data_publicacao?: string | null
          escopo?: string
          franquia_id?: string | null
          hora_publicacao?: string | null
          id?: string
          legenda?: string
          legenda_shorts?: string
          media_url?: string | null
          observacoes?: string
          status?: string
          tipo?: string
          titulo?: string
          titulo_shorts?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_social_posts_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_sugestoes: {
        Row: {
          area: string
          autor_id: string
          autor_nome: string
          created_at: string
          id: string
          resposta: string | null
          rota: string
          status: string
          texto: string
          tipo: string
          updated_at: string
        }
        Insert: {
          area: string
          autor_id: string
          autor_nome: string
          created_at?: string
          id?: string
          resposta?: string | null
          rota: string
          status?: string
          texto: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          area?: string
          autor_id?: string
          autor_nome?: string
          created_at?: string
          id?: string
          resposta?: string | null
          rota?: string
          status?: string
          texto?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      franquia_tarefas: {
        Row: {
          created_at: string
          criado_por: string
          descricao: string | null
          franquia_id: string
          id: string
          prazo: string | null
          prioridade: string
          responsavel_id: string | null
          status: string
          titulo: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          criado_por?: string
          descricao?: string | null
          franquia_id: string
          id?: string
          prazo?: string | null
          prioridade?: string
          responsavel_id?: string | null
          status?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          criado_por?: string
          descricao?: string | null
          franquia_id?: string
          id?: string
          prazo?: string | null
          prioridade?: string
          responsavel_id?: string | null
          status?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_tarefas_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_turmas: {
        Row: {
          ativo: boolean
          capacidade: number | null
          created_at: string
          curso: string
          data_fim: string | null
          data_inicio: string | null
          franquia_id: string
          id: string
          nome: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          capacidade?: number | null
          created_at?: string
          curso: string
          data_fim?: string | null
          data_inicio?: string | null
          franquia_id: string
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          capacidade?: number | null
          created_at?: string
          curso?: string
          data_fim?: string | null
          data_inicio?: string | null
          franquia_id?: string
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_turmas_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_user_roles: {
        Row: {
          created_at: string
          role: string
          user_id: string
        }
        Insert: {
          created_at?: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      franquia_vendas: {
        Row: {
          created_at: string
          criado_por: string
          data_registro: string
          data_venda: string
          forma_pagamento: string
          franquia_id: string
          id: string
          lead_id: string
          observacoes: string | null
          status: string
          turma_id: string | null
          updated_at: string
          valor_bruto: number
          valor_liquido: number
          vendedor_id: string
        }
        Insert: {
          created_at?: string
          criado_por?: string
          data_registro?: string
          data_venda: string
          forma_pagamento: string
          franquia_id: string
          id?: string
          lead_id: string
          observacoes?: string | null
          status?: string
          turma_id?: string | null
          updated_at?: string
          valor_bruto: number
          valor_liquido: number
          vendedor_id: string
        }
        Update: {
          created_at?: string
          criado_por?: string
          data_registro?: string
          data_venda?: string
          forma_pagamento?: string
          franquia_id?: string
          id?: string
          lead_id?: string
          observacoes?: string | null
          status?: string
          turma_id?: string | null
          updated_at?: string
          valor_bruto?: number
          valor_liquido?: number
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_vendas_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_metas_vendedor: {
        Row: {
          competencia: string
          created_at: string
          franquia_id: string
          id: string
          meta_matriculas: number
          updated_at: string
          vendedor_id: string
        }
        Insert: {
          competencia: string
          created_at?: string
          franquia_id: string
          id?: string
          meta_matriculas: number
          updated_at?: string
          vendedor_id: string
        }
        Update: {
          competencia?: string
          created_at?: string
          franquia_id?: string
          id?: string
          meta_matriculas?: number
          updated_at?: string
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_metas_vendedor_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_regra_comissao: {
        Row: {
          ativo: boolean
          created_at: string
          criado_por: string
          franquia_id: string
          id: string
          observacoes: string | null
          percentual: number
          updated_at: string
          vendedor_id: string | null
        }
        Insert: {
          ativo?: boolean
          created_at?: string
          criado_por?: string
          franquia_id: string
          id?: string
          observacoes?: string | null
          percentual: number
          updated_at?: string
          vendedor_id?: string | null
        }
        Update: {
          ativo?: boolean
          created_at?: string
          criado_por?: string
          franquia_id?: string
          id?: string
          observacoes?: string | null
          percentual?: number
          updated_at?: string
          vendedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "franquia_regra_comissao_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquia_comissoes_fechamento: {
        Row: {
          competencia: string
          created_at: string
          fechado_em: string
          fechado_por: string
          franquia_id: string
          id: string
          observacoes: string | null
          pago_em: string | null
          percentual_aplicado: number
          status: string
          total_vendas_liquido: number
          updated_at: string
          valor_comissao: number
          vendedor_id: string
        }
        Insert: {
          competencia: string
          created_at?: string
          fechado_em?: string
          fechado_por: string
          franquia_id: string
          id?: string
          observacoes?: string | null
          pago_em?: string | null
          percentual_aplicado: number
          status?: string
          total_vendas_liquido: number
          updated_at?: string
          valor_comissao: number
          vendedor_id: string
        }
        Update: {
          competencia?: string
          created_at?: string
          fechado_em?: string
          fechado_por?: string
          franquia_id?: string
          id?: string
          observacoes?: string | null
          pago_em?: string | null
          percentual_aplicado?: number
          status?: string
          total_vendas_liquido?: number
          updated_at?: string
          valor_comissao?: number
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "franquia_comissoes_fechamento_franquia_id_fkey"
            columns: ["franquia_id"]
            isOneToOne: false
            referencedRelation: "franquias"
            referencedColumns: ["id"]
          },
        ]
      }
      franquias: {
        Row: {
          ativo: boolean
          cidade: string | null
          cnpj: string | null
          created_at: string
          data_inauguracao: string | null
          estado: string | null
          id: string
          nome: string
          responsavel_email: string | null
          responsavel_nome: string | null
        }
        Insert: {
          ativo?: boolean
          cidade?: string | null
          cnpj?: string | null
          created_at?: string
          data_inauguracao?: string | null
          estado?: string | null
          id?: string
          nome: string
          responsavel_email?: string | null
          responsavel_nome?: string | null
        }
        Update: {
          ativo?: boolean
          cidade?: string | null
          cnpj?: string | null
          created_at?: string
          data_inauguracao?: string | null
          estado?: string | null
          id?: string
          nome?: string
          responsavel_email?: string | null
          responsavel_nome?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      franquia_captura_admitir: {
        Args: { p_contato_hash: string; p_ip_hash: string }
        Returns: boolean
      }
      franquia_comercial_ciclo_venda: {
        Args: { p_franquia_id: string; p_meses?: number }
        Returns: { dias_medio: number; amostras: number }[]
      }
      franquia_comercial_funil: {
        Args: { p_franquia_id: string; p_inicio: string; p_fim: string }
        Returns: { etapa: string; quantidade: number }[]
      }
      franquia_comercial_leads_canal_mes: {
        Args: { p_franquia_id: string; p_meses?: number }
        Returns: { mes: string; canal_nome: string; quantidade: number }[]
      }
      franquia_comercial_vendas_dia_semana: {
        Args: { p_franquia_id: string; p_meses?: number }
        Returns: { dia_semana: number; quantidade: number }[]
      }
      franquia_comercial_vendas_mes: {
        Args: { p_franquia_id: string; p_meses?: number }
        Returns: { mes: string; quantidade: number; valor_liquido: number }[]
      }
      franquia_comercial_vendedor_resumo: {
        Args: { p_franquia_id: string; p_competencia: string }
        Returns: { vendedor_id: string; leads_atribuidos: number; vendas: number; valor_liquido: number; atividades: number }[]
      }
      franquia_fecha_comissao: {
        Args: { p_vendedor_id: string; p_competencia: string }
        Returns: Database["public"]["Tables"]["franquia_comissoes_fechamento"]["Row"]
      }
      franquia_fecha_royalties: {
        Args: { p_franquia_id: string; p_competencia: string }
        Returns: Database["public"]["Tables"]["franquia_royalties_fechamento"]["Row"]
      }
      franquia_is_franqueador: { Args: never; Returns: boolean }
      franquia_is_vendedor: { Args: never; Returns: boolean }
      franquia_minha_unidade: { Args: never; Returns: string }
      franquia_usuario_ativo: { Args: never; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const
