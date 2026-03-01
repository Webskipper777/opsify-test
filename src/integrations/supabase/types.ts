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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      footer_nav_items: {
        Row: {
          anchor: string
          created_at: string
          id: string
          label: string
          sort_order: number
          visible: boolean
        }
        Insert: {
          anchor: string
          created_at?: string
          id?: string
          label: string
          sort_order?: number
          visible?: boolean
        }
        Update: {
          anchor?: string
          created_at?: string
          id?: string
          label?: string
          sort_order?: number
          visible?: boolean
        }
        Relationships: []
      }
      form_fields: {
        Row: {
          created_at: string
          field_type: Database["public"]["Enums"]["field_type"]
          id: string
          label: string
          options: Json | null
          placeholder: string | null
          required: boolean
          sort_order: number
          visible: boolean
        }
        Insert: {
          created_at?: string
          field_type?: Database["public"]["Enums"]["field_type"]
          id?: string
          label: string
          options?: Json | null
          placeholder?: string | null
          required?: boolean
          sort_order?: number
          visible?: boolean
        }
        Update: {
          created_at?: string
          field_type?: Database["public"]["Enums"]["field_type"]
          id?: string
          label?: string
          options?: Json | null
          placeholder?: string | null
          required?: boolean
          sort_order?: number
          visible?: boolean
        }
        Relationships: []
      }
      form_submissions: {
        Row: {
          created_at: string
          data: Json
          id: string
        }
        Insert: {
          created_at?: string
          data?: Json
          id?: string
        }
        Update: {
          created_at?: string
          data?: Json
          id?: string
        }
        Relationships: []
      }
      nav_items: {
        Row: {
          anchor: string
          created_at: string
          cta_url: string | null
          id: string
          is_cta: boolean
          label: string
          sort_order: number
          visible: boolean
        }
        Insert: {
          anchor: string
          created_at?: string
          cta_url?: string | null
          id?: string
          is_cta?: boolean
          label: string
          sort_order?: number
          visible?: boolean
        }
        Update: {
          anchor?: string
          created_at?: string
          cta_url?: string | null
          id?: string
          is_cta?: boolean
          label?: string
          sort_order?: number
          visible?: boolean
        }
        Relationships: []
      }
      page_versions: {
        Row: {
          content: Json
          id: string
          label: string | null
          page_id: string
          published_at: string
        }
        Insert: {
          content?: Json
          id?: string
          label?: string | null
          page_id: string
          published_at?: string
        }
        Update: {
          content?: Json
          id?: string
          label?: string | null
          page_id?: string
          published_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "page_versions_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "pages"
            referencedColumns: ["id"]
          },
        ]
      }
      pages: {
        Row: {
          admin_name: string
          browser_title: string
          created_at: string
          draft_content: Json
          id: string
          is_default: boolean
          is_published: boolean
          live_content: Json
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          admin_name: string
          browser_title: string
          created_at?: string
          draft_content?: Json
          id?: string
          is_default?: boolean
          is_published?: boolean
          live_content?: Json
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          admin_name?: string
          browser_title?: string
          created_at?: string
          draft_content?: Json
          id?: string
          is_default?: boolean
          is_published?: boolean
          live_content?: Json
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      settings_versions: {
        Row: {
          created_at: string
          id: string
          label: string | null
          settings_data: Json
        }
        Insert: {
          created_at?: string
          id?: string
          label?: string | null
          settings_data?: Json
        }
        Update: {
          created_at?: string
          id?: string
          label?: string | null
          settings_data?: Json
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          favicon_url: string | null
          font_family: string
          font_size_normal: string
          font_size_small: string
          font_size_subtitle: string
          font_size_title: string
          footer_logo_url: string | null
          footer_text: string
          id: string
          linkedin_url: string
          linkedin_visible: boolean
          logo_url: string | null
          updated_at: string
          webhook_url: string
        }
        Insert: {
          favicon_url?: string | null
          font_family?: string
          font_size_normal?: string
          font_size_small?: string
          font_size_subtitle?: string
          font_size_title?: string
          footer_logo_url?: string | null
          footer_text?: string
          id?: string
          linkedin_url?: string
          linkedin_visible?: boolean
          logo_url?: string | null
          updated_at?: string
          webhook_url?: string
        }
        Update: {
          favicon_url?: string | null
          font_family?: string
          font_size_normal?: string
          font_size_small?: string
          font_size_subtitle?: string
          font_size_title?: string
          footer_logo_url?: string | null
          footer_text?: string
          id?: string
          linkedin_url?: string
          linkedin_visible?: boolean
          logo_url?: string | null
          updated_at?: string
          webhook_url?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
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
      [_ in never]: never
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
      app_role: "admin" | "user"
      field_type:
        | "text"
        | "email"
        | "phone"
        | "textarea"
        | "checkbox"
        | "multi_select"
        | "single_select"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "user"],
      field_type: [
        "text",
        "email",
        "phone",
        "textarea",
        "checkbox",
        "multi_select",
        "single_select",
      ],
    },
  },
} as const
