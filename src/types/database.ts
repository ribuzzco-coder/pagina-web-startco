export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          created_at: string;
          email: string;
          full_name: string | null;
          id: string;
          is_active: boolean;
          role: Database["public"]["Enums"]["admin_role"];
        };
        Insert: {
          created_at?: string;
          email: string;
          full_name?: string | null;
          id: string;
          is_active?: boolean;
          role?: Database["public"]["Enums"]["admin_role"];
        };
        Update: {
          created_at?: string;
          email?: string;
          full_name?: string | null;
          id?: string;
          is_active?: boolean;
          role?: Database["public"]["Enums"]["admin_role"];
        };
        Relationships: [];
      };
      audit_logs: {
        Row: {
          action: string;
          actor_id: string | null;
          created_at: string;
          entity_id: string | null;
          entity_type: Database["public"]["Enums"]["audit_entity_type"];
          id: string;
          metadata: Json;
        };
        Insert: {
          action: string;
          actor_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type: Database["public"]["Enums"]["audit_entity_type"];
          id?: string;
          metadata?: Json;
        };
        Update: {
          action?: string;
          actor_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: Database["public"]["Enums"]["audit_entity_type"];
          id?: string;
          metadata?: Json;
        };
        Relationships: [];
      };
      diagnostic_requests: {
        Row: {
          a_quien_vende: string | null;
          autoridad: string | null;
          cargo: string | null;
          contexto: string | null;
          created_at: string;
          data_consent_at: string | null;
          email: string;
          empresa: string;
          fit_score: number;
          id: string;
          internal_notes: string | null;
          meta_concreta: string | null;
          nombre: string;
          presupuesto: string | null;
          proceso_actual: string | null;
          que_frena: string | null;
          que_vende: string | null;
          reto_principal: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          routing_tier: Database["public"]["Enums"]["diagnostic_routing_tier"];
          sector: string;
          source: string;
          status: Database["public"]["Enums"]["diagnostic_request_status"];
          submission_hash: string;
          submission_revision: string | null;
          sheets_next_attempt_at: string | null;
          tamano_equipo: string | null;
          updated_at: string;
          urgencia: string | null;
          whatsapp: string | null;
          ya_esta_vendiendo: boolean | null;
        };
        Insert: {
          a_quien_vende?: string | null;
          autoridad?: string | null;
          cargo?: string | null;
          contexto?: string | null;
          created_at?: string;
          data_consent_at?: string | null;
          email: string;
          empresa: string;
          fit_score?: number;
          id?: string;
          internal_notes?: string | null;
          meta_concreta?: string | null;
          nombre: string;
          presupuesto?: string | null;
          proceso_actual?: string | null;
          que_frena?: string | null;
          que_vende?: string | null;
          reto_principal?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          routing_tier?: Database["public"]["Enums"]["diagnostic_routing_tier"];
          sector: string;
          source?: string;
          status?: Database["public"]["Enums"]["diagnostic_request_status"];
          submission_hash: string;
          tamano_equipo?: string | null;
          updated_at?: string;
          urgencia?: string | null;
          whatsapp?: string | null;
          ya_esta_vendiendo?: boolean | null;
        };
        Update: {
          a_quien_vende?: string | null;
          autoridad?: string | null;
          cargo?: string | null;
          contexto?: string | null;
          created_at?: string;
          data_consent_at?: string | null;
          email?: string;
          empresa?: string;
          fit_score?: number;
          id?: string;
          internal_notes?: string | null;
          meta_concreta?: string | null;
          nombre?: string;
          presupuesto?: string | null;
          proceso_actual?: string | null;
          que_frena?: string | null;
          que_vende?: string | null;
          reto_principal?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          routing_tier?: Database["public"]["Enums"]["diagnostic_routing_tier"];
          sector?: string;
          source?: string;
          status?: Database["public"]["Enums"]["diagnostic_request_status"];
          submission_hash?: string;
          sheets_next_attempt_at?: string | null;
          tamano_equipo?: string | null;
          updated_at?: string;
          urgencia?: string | null;
          whatsapp?: string | null;
          ya_esta_vendiendo?: boolean | null;
        };
        Relationships: [];
      };
      smart_objects_leads: {
        Row: {
          id: string;
          created_at: string;
          source: string;
          archetype: string;
          establishment: string;
          status: string;
          details: Json;
        };
        Insert: {
          id: string;
          created_at?: string;
          source: string;
          archetype: string;
          establishment: string;
          status?: string;
          details: Json;
        };
        Update: Partial<Database["public"]["Tables"]["smart_objects_leads"]["Insert"]>;
        Relationships: [];
      };
      nfc_requests: {
        Row: {
          add_on: string;
          business: string | null;
          created_at: string;
          data_consent_at: string;
          id: string;
          name: string;
          product: string;
          purpose: string;
          quantity: string;
          referrer: string | null;
          request_ip: string | null;
          source: string;
          user_agent: string | null;
          whatsapp: string;
        };
        Insert: {
          add_on: string;
          business?: string | null;
          created_at?: string;
          data_consent_at?: string;
          id?: string;
          name: string;
          product: string;
          purpose: string;
          quantity: string;
          referrer?: string | null;
          request_ip?: string | null;
          source?: string;
          user_agent?: string | null;
          whatsapp: string;
        };
        Update: {
          add_on?: string;
          business?: string | null;
          created_at?: string;
          data_consent_at?: string;
          id?: string;
          name?: string;
          product?: string;
          purpose?: string;
          quantity?: string;
          referrer?: string | null;
          request_ip?: string | null;
          source?: string;
          user_agent?: string | null;
          whatsapp?: string;
        };
        Relationships: [];
      };
      lead_events: {
        Row: {
          actor_id: string | null;
          created_at: string;
          diagnostic_request_id: string | null;
          event_type: Database["public"]["Enums"]["lead_event_type"];
          id: string;
          metadata: Json;
        };
        Insert: {
          actor_id?: string | null;
          created_at?: string;
          diagnostic_request_id?: string | null;
          event_type: Database["public"]["Enums"]["lead_event_type"];
          id?: string;
          metadata?: Json;
        };
        Update: {
          actor_id?: string | null;
          created_at?: string;
          diagnostic_request_id?: string | null;
          event_type?: Database["public"]["Enums"]["lead_event_type"];
          id?: string;
          metadata?: Json;
        };
        Relationships: [];
      };
      rate_limit_buckets: {
        Row: {
          count: number;
          created_at: string;
          identifier_hash: string;
          scope: string;
          updated_at: string;
          window_start: string;
        };
        Insert: {
          count?: number;
          created_at?: string;
          identifier_hash: string;
          scope: string;
          updated_at?: string;
          window_start: string;
        };
        Update: {
          count?: number;
          created_at?: string;
          identifier_hash?: string;
          scope?: string;
          updated_at?: string;
          window_start?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      receive_diagnostic: {
        Args: { p_request: Json; p_revision: string; p_lookback_hours: number; p_sync: boolean; p_legacy_match: string | null };
        Returns: { id: string; fit_score: number; routing_tier: Database["public"]["Enums"]["diagnostic_routing_tier"]; duplicate: boolean }[];
      };
      claim_diagnostic_sheet_batch: {
        Args: Record<string, never>;
        Returns: DiagnosticRequestRow[];
      };
      check_rate_limit: {
        Args: {
          p_identifier_hash: string;
          p_limit: number;
          p_scope: string;
          p_window_ms: number;
        };
        Returns: {
          allowed: boolean;
          remaining: number;
          reset_at: string;
        }[];
      };
      is_active_admin: {
        Args: {
          user_id?: string | null;
        };
        Returns: boolean;
      };
    };
    Enums: {
      admin_role: "owner" | "admin" | "reviewer";
      audit_entity_type:
        | "diagnostic_request"
        | "lead_event"
        | "admin_profile"
        | "system";
      diagnostic_request_status:
        | "pending_review"
        | "reviewed"
        | "qualified"
        | "unqualified"
        | "archived";
      diagnostic_routing_tier: "llamada" | "regalos" | "newsletter";
      lead_event_type:
        | "diagnostic_request_created"
        | "duplicate_detected"
        | "cta_clicked"
        | "reviewed"
        | "status_changed"
        | "note_added";
    };
    CompositeTypes: Record<string, never>;
  };
};

type PublicSchema = Database["public"];
type PublicTables = PublicSchema["Tables"];

export type TableName = keyof PublicTables;
export type TableRow<T extends TableName> = PublicTables[T]["Row"];
export type TableInsert<T extends TableName> = PublicTables[T]["Insert"];
export type TableUpdate<T extends TableName> = PublicTables[T]["Update"];

export type DiagnosticRequestRow = TableRow<"diagnostic_requests">;
export type DiagnosticRequestInsert = TableInsert<"diagnostic_requests">;
export type DiagnosticRequestUpdate = TableUpdate<"diagnostic_requests">;
export type LeadEventInsert = TableInsert<"lead_events">;
export type AdminProfileRow = TableRow<"admin_profiles">;
export type AuditLogInsert = TableInsert<"audit_logs">;
