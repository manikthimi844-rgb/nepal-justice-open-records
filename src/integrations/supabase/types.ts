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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_invites: {
        Row: {
          email: string
        }
        ComputedFields: never
        Insert: {
          email: string
        }
        Update: {
          email?: string
        }
        Relationships: []
      }
      case_sources: {
        Row: {
          case_id: string
          checked_on: string | null
          id: string
          name_en: string
          name_ne: string
          url: string
          verification: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          checked_on?: string | null
          id?: string
          name_en: string
          name_ne: string
          url: string
          verification?: string
        }
        Update: {
          case_id?: string
          checked_on?: string | null
          id?: string
          name_en?: string
          name_ne?: string
          url?: string
          verification?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_sources_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "case_sources_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases_public"
            referencedColumns: ["id"]
          },
        ]
      }
      case_updates: {
        Row: {
          case_id: string
          date: string
          id: string
          source_url: string
          source_verification: string
          text_en: string
          text_ne: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          date: string
          id?: string
          source_url: string
          source_verification?: string
          text_en: string
          text_ne: string
        }
        Update: {
          case_id?: string
          date?: string
          id?: string
          source_url?: string
          source_verification?: string
          text_en?: string
          text_ne?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_updates_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "case_updates_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases_public"
            referencedColumns: ["id"]
          },
        ]
      }
      cases: {
        Row: {
          code_en: string
          code_ne: string
          id: string
          last_checked: string
          province_en: string
          province_ne: string
          stage: number
          status: string
          summary_en: string
          summary_ne: string
          verification: string
        }
        ComputedFields: never
        Insert: {
          code_en: string
          code_ne: string
          id?: string
          last_checked: string
          province_en: string
          province_ne: string
          stage: number
          status: string
          summary_en: string
          summary_ne: string
          verification?: string
        }
        Update: {
          code_en?: string
          code_ne?: string
          id?: string
          last_checked?: string
          province_en?: string
          province_ne?: string
          stage?: number
          status?: string
          summary_en?: string
          summary_ne?: string
          verification?: string
        }
        Relationships: []
      }
      laws: {
        Row: {
          id: string
          kind: string
          last_checked: string
          source_url: string
          text_en: string
          text_ne: string
          title_en: string
          title_ne: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          kind: string
          last_checked: string
          source_url: string
          text_en: string
          text_ne: string
          title_en: string
          title_ne: string
        }
        Update: {
          id?: string
          kind?: string
          last_checked?: string
          source_url?: string
          text_en?: string
          text_ne?: string
          title_en?: string
          title_ne?: string
        }
        Relationships: []
      }
      national_statistics: {
        Row: {
          checked_on: string
          id: string
          minor_victims: number | null
          note_en: string
          note_ne: string
          period_en: string
          period_ne: string
          reported_cases: number | null
          source_name: string
          source_url: string
          verdict_cases: number | null
          without_verdict_cases: number | null
        }
        ComputedFields: never
        Insert: {
          checked_on?: string
          id?: string
          minor_victims?: number | null
          note_en: string
          note_ne: string
          period_en: string
          period_ne: string
          reported_cases?: number | null
          source_name?: string
          source_url?: string
          verdict_cases?: number | null
          without_verdict_cases?: number | null
        }
        Update: {
          checked_on?: string
          id?: string
          minor_victims?: number | null
          note_en?: string
          note_ne?: string
          period_en?: string
          period_ne?: string
          reported_cases?: number | null
          source_name?: string
          source_url?: string
          verdict_cases?: number | null
          without_verdict_cases?: number | null
        }
        Relationships: []
      }
      submissions: {
        Row: {
          admin_note: string
          case_id: string | null
          contact: string | null
          created_at: string
          id: string
          message: string
          privacy_confirmed: boolean
          source_url: string | null
          status: string
          type: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string
          case_id?: string | null
          contact?: string | null
          created_at?: string
          id?: string
          message: string
          privacy_confirmed: boolean
          source_url?: string | null
          status?: string
          type: string
        }
        Update: {
          admin_note?: string
          case_id?: string | null
          contact?: string | null
          created_at?: string
          id?: string
          message?: string
          privacy_confirmed?: boolean
          source_url?: string | null
          status?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "submissions_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases_public"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      cases_public: {
        Row: {
          code_en: string | null
          code_ne: string | null
          id: string | null
          last_checked: string | null
          needs_recheck: boolean | null
          province_en: string | null
          province_ne: string | null
          stage: number | null
          status: string | null
          summary_en: string | null
          summary_ne: string | null
        }
        ComputedFields: never
        Insert: {
          code_en?: string | null
          code_ne?: string | null
          id?: string | null
          last_checked?: string | null
          needs_recheck?: never
          province_en?: string | null
          province_ne?: string | null
          stage?: number | null
          status?: string | null
          summary_en?: string | null
          summary_ne?: string | null
        }
        Update: {
          code_en?: string | null
          code_ne?: string | null
          id?: string | null
          last_checked?: string | null
          needs_recheck?: never
          province_en?: string | null
          province_ne?: string | null
          stage?: number | null
          status?: string | null
          summary_en?: string | null
          summary_ne?: string | null
        }
        Relationships: []
      }
      tracked_case_totals: {
        Row: {
          awaiting_verification: number | null
          total: number | null
          verdict: number | null
          without_verified_verdict: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin"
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
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
