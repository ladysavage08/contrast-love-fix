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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_audit_log: {
        Row: {
          created_at: string
          email: string | null
          event_type: string
          id: string
          metadata: Json
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email?: string | null
          event_type: string
          id?: string
          metadata?: Json
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          event_type?: string
          id?: string
          metadata?: Json
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      boh_recordings: {
        Row: {
          archived: boolean
          county_slug: string
          created_at: string
          duration: string | null
          id: string
          meeting_date: string
          notes: string | null
          platform: string
          published: boolean
          recording_url: string
          title: string | null
          updated_at: string
          updated_by_email: string | null
        }
        Insert: {
          archived?: boolean
          county_slug: string
          created_at?: string
          duration?: string | null
          id?: string
          meeting_date: string
          notes?: string | null
          platform?: string
          published?: boolean
          recording_url: string
          title?: string | null
          updated_at?: string
          updated_by_email?: string | null
        }
        Update: {
          archived?: boolean
          county_slug?: string
          created_at?: string
          duration?: string | null
          id?: string
          meeting_date?: string
          notes?: string | null
          platform?: string
          published?: boolean
          recording_url?: string
          title?: string | null
          updated_at?: string
          updated_by_email?: string | null
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          email_error: string | null
          email_sent: boolean
          id: string
          ip_hash: string | null
          message: string
          name: string
          phone: string | null
          subject: string
          user_agent: string | null
        }
        Insert: {
          created_at?: string
          email: string
          email_error?: string | null
          email_sent?: boolean
          id?: string
          ip_hash?: string | null
          message: string
          name: string
          phone?: string | null
          subject: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          email_error?: string | null
          email_sent?: boolean
          id?: string
          ip_hash?: string | null
          message?: string
          name?: string
          phone?: string | null
          subject?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      county_hours: {
        Row: {
          county_slug: string
          created_at: string
          hours: Json | null
          hours_summary: Json | null
          id: string
          lunch_closure: string | null
          notes: Json | null
          published: boolean
          site_name: string | null
          staffing: Json | null
          updated_at: string
          updated_by_email: string | null
          walk_in_hours: Json | null
        }
        Insert: {
          county_slug: string
          created_at?: string
          hours?: Json | null
          hours_summary?: Json | null
          id?: string
          lunch_closure?: string | null
          notes?: Json | null
          published?: boolean
          site_name?: string | null
          staffing?: Json | null
          updated_at?: string
          updated_by_email?: string | null
          walk_in_hours?: Json | null
        }
        Update: {
          county_slug?: string
          created_at?: string
          hours?: Json | null
          hours_summary?: Json | null
          id?: string
          lunch_closure?: string | null
          notes?: Json | null
          published?: boolean
          site_name?: string | null
          staffing?: Json | null
          updated_at?: string
          updated_by_email?: string | null
          walk_in_hours?: Json | null
        }
        Relationships: []
      }
      flu_clinics: {
        Row: {
          access_type: string
          archived: boolean
          city_state_zip: string | null
          clinic_date: string
          contact_info: string | null
          county_slug: string
          created_at: string
          end_time: string | null
          id: string
          name: string
          published: boolean
          registration_url: string | null
          special_instructions: string | null
          start_time: string | null
          street_address: string | null
          updated_at: string
          updated_by_email: string | null
        }
        Insert: {
          access_type?: string
          archived?: boolean
          city_state_zip?: string | null
          clinic_date: string
          contact_info?: string | null
          county_slug: string
          created_at?: string
          end_time?: string | null
          id?: string
          name: string
          published?: boolean
          registration_url?: string | null
          special_instructions?: string | null
          start_time?: string | null
          street_address?: string | null
          updated_at?: string
          updated_by_email?: string | null
        }
        Update: {
          access_type?: string
          archived?: boolean
          city_state_zip?: string | null
          clinic_date?: string
          contact_info?: string | null
          county_slug?: string
          created_at?: string
          end_time?: string | null
          id?: string
          name?: string
          published?: boolean
          registration_url?: string | null
          special_instructions?: string | null
          start_time?: string | null
          street_address?: string | null
          updated_at?: string
          updated_by_email?: string | null
        }
        Relationships: []
      }
      hero_slides: {
        Row: {
          created_at: string
          cta_href: string | null
          cta_label: string | null
          display_order: number
          enabled: boolean
          end_at: string | null
          eyebrow: string | null
          focal: string | null
          id: string
          image_alt: string
          image_url: string | null
          secondary_cta_href: string | null
          secondary_cta_label: string | null
          start_at: string | null
          status: string
          subtitle: string | null
          title: string
          updated_at: string
          updated_by_email: string | null
        }
        Insert: {
          created_at?: string
          cta_href?: string | null
          cta_label?: string | null
          display_order?: number
          enabled?: boolean
          end_at?: string | null
          eyebrow?: string | null
          focal?: string | null
          id?: string
          image_alt?: string
          image_url?: string | null
          secondary_cta_href?: string | null
          secondary_cta_label?: string | null
          start_at?: string | null
          status?: string
          subtitle?: string | null
          title: string
          updated_at?: string
          updated_by_email?: string | null
        }
        Update: {
          created_at?: string
          cta_href?: string | null
          cta_label?: string | null
          display_order?: number
          enabled?: boolean
          end_at?: string | null
          eyebrow?: string | null
          focal?: string | null
          id?: string
          image_alt?: string
          image_url?: string | null
          secondary_cta_href?: string | null
          secondary_cta_label?: string | null
          start_at?: string | null
          status?: string
          subtitle?: string | null
          title?: string
          updated_at?: string
          updated_by_email?: string | null
        }
        Relationships: []
      }
      post_event_dates: {
        Row: {
          cancellation_note: string | null
          cancelled: boolean
          created_at: string
          details: string | null
          end_date: string | null
          end_time: string | null
          event_date: string
          event_time: string | null
          id: string
          link_label: string | null
          link_url: string | null
          location: string | null
          post_id: string
          source_post_id: string | null
          start_time: string | null
          updated_at: string
        }
        Insert: {
          cancellation_note?: string | null
          cancelled?: boolean
          created_at?: string
          details?: string | null
          end_date?: string | null
          end_time?: string | null
          event_date: string
          event_time?: string | null
          id?: string
          link_label?: string | null
          link_url?: string | null
          location?: string | null
          post_id: string
          source_post_id?: string | null
          start_time?: string | null
          updated_at?: string
        }
        Update: {
          cancellation_note?: string | null
          cancelled?: boolean
          created_at?: string
          details?: string | null
          end_date?: string | null
          end_time?: string | null
          event_date?: string
          event_time?: string | null
          id?: string
          link_label?: string | null
          link_url?: string | null
          location?: string | null
          post_id?: string
          source_post_id?: string | null
          start_time?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_event_dates_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_slug_redirects: {
        Row: {
          active: boolean
          created_at: string
          new_slug: string
          old_slug: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          new_slug: string
          old_slug: string
        }
        Update: {
          active?: boolean
          created_at?: string
          new_slug?: string
          old_slug?: string
        }
        Relationships: []
      }
      posts: {
        Row: {
          article_page_reference: string | null
          author_name: string | null
          body: string | null
          cancellation_note: string | null
          cancelled: boolean
          cancelled_at: string | null
          category: string | null
          created_at: string
          cta_label: string | null
          cta_url: string | null
          download_file_type: string | null
          download_page_count: number | null
          download_url: string | null
          event_date: string | null
          event_end_date: string | null
          event_link: string | null
          event_location: string | null
          event_time: string | null
          excerpt: string | null
          external_publication_url: string | null
          featured_image_alt: string | null
          featured_image_decorative: boolean
          featured_image_url: string | null
          homepage_expires_on: string | null
          homepage_featured: boolean
          id: string
          post_type: string
          publication_name: string | null
          published: boolean
          published_at: string
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          article_page_reference?: string | null
          author_name?: string | null
          body?: string | null
          cancellation_note?: string | null
          cancelled?: boolean
          cancelled_at?: string | null
          category?: string | null
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          download_file_type?: string | null
          download_page_count?: number | null
          download_url?: string | null
          event_date?: string | null
          event_end_date?: string | null
          event_link?: string | null
          event_location?: string | null
          event_time?: string | null
          excerpt?: string | null
          external_publication_url?: string | null
          featured_image_alt?: string | null
          featured_image_decorative?: boolean
          featured_image_url?: string | null
          homepage_expires_on?: string | null
          homepage_featured?: boolean
          id?: string
          post_type?: string
          publication_name?: string | null
          published?: boolean
          published_at?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          article_page_reference?: string | null
          author_name?: string | null
          body?: string | null
          cancellation_note?: string | null
          cancelled?: boolean
          cancelled_at?: string | null
          category?: string | null
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          download_file_type?: string | null
          download_page_count?: number | null
          download_url?: string | null
          event_date?: string | null
          event_end_date?: string | null
          event_link?: string | null
          event_location?: string | null
          event_time?: string | null
          excerpt?: string | null
          external_publication_url?: string | null
          featured_image_alt?: string | null
          featured_image_decorative?: boolean
          featured_image_url?: string | null
          homepage_expires_on?: string | null
          homepage_featured?: boolean
          id?: string
          post_type?: string
          publication_name?: string | null
          published?: boolean
          published_at?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      schedule_exceptions: {
        Row: {
          close_time: string | null
          county_slugs: string[]
          created_at: string
          districtwide: boolean
          end_date: string
          id: string
          is_emergency: boolean
          kind: string
          open_time: string | null
          public_note: string | null
          site_name: string | null
          start_date: string
          status: string
          title: string
          updated_at: string
          updated_by_email: string | null
        }
        Insert: {
          close_time?: string | null
          county_slugs?: string[]
          created_at?: string
          districtwide?: boolean
          end_date: string
          id?: string
          is_emergency?: boolean
          kind?: string
          open_time?: string | null
          public_note?: string | null
          site_name?: string | null
          start_date: string
          status?: string
          title?: string
          updated_at?: string
          updated_by_email?: string | null
        }
        Update: {
          close_time?: string | null
          county_slugs?: string[]
          created_at?: string
          districtwide?: boolean
          end_date?: string
          id?: string
          is_emergency?: boolean
          kind?: string
          open_time?: string | null
          public_note?: string | null
          site_name?: string | null
          start_date?: string
          status?: string
          title?: string
          updated_at?: string
          updated_by_email?: string | null
        }
        Relationships: []
      }
      site_links: {
        Row: {
          active: boolean
          created_at: string
          id: string
          label: string
          location: string | null
          notes: string | null
          slug: string
          updated_at: string
          updated_by_email: string | null
          url: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          label: string
          location?: string | null
          notes?: string | null
          slug: string
          updated_at?: string
          updated_by_email?: string | null
          url: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          label?: string
          location?: string | null
          notes?: string | null
          slug?: string
          updated_at?: string
          updated_by_email?: string | null
          url?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          draft_value: Json | null
          id: string
          key: string
          status: string
          updated_at: string
          updated_by: string | null
          updated_by_email: string | null
          value: Json
        }
        Insert: {
          draft_value?: Json | null
          id?: string
          key: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_email?: string | null
          value?: Json
        }
        Update: {
          draft_value?: Json | null
          id?: string
          key?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
          updated_by_email?: string | null
          value?: Json
        }
        Relationships: []
      }
      staff_directory: {
        Row: {
          county: string | null
          created_at: string
          department: string | null
          display_order: number
          email: string | null
          full_name: string
          id: string
          job_title: string | null
          last_name: string
          notes: string | null
          office_location: string | null
          phone: string | null
          photo_url: string | null
          published: boolean
          updated_at: string
        }
        Insert: {
          county?: string | null
          created_at?: string
          department?: string | null
          display_order?: number
          email?: string | null
          full_name: string
          id?: string
          job_title?: string | null
          last_name: string
          notes?: string | null
          office_location?: string | null
          phone?: string | null
          photo_url?: string | null
          published?: boolean
          updated_at?: string
        }
        Update: {
          county?: string | null
          created_at?: string
          department?: string | null
          display_order?: number
          email?: string | null
          full_name?: string
          id?: string
          job_title?: string | null
          last_name?: string
          notes?: string | null
          office_location?: string | null
          phone?: string | null
          photo_url?: string | null
          published?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wego_event_requests: {
        Row: {
          additional_notes: string | null
          contact_name: string
          contact_title: string | null
          created_at: string
          electricity_available: boolean
          email: string
          email_error: string | null
          email_sent: boolean
          event_address: string
          event_city: string
          event_county: string | null
          event_date: string
          event_end_time: string
          event_name: string
          event_start_time: string
          expected_attendance: number
          id: string
          ip_hash: string | null
          onsite_contact_name: string
          onsite_contact_phone: string
          organization_name: string
          parking_level_accessible: boolean
          phone: string
          services_other_detail: string | null
          services_requested: string[]
          setup_instructions: string | null
          space_for_unit: boolean
          status: Database["public"]["Enums"]["wego_request_status"]
          status_notes: string | null
          status_updated_at: string | null
          status_updated_by: string | null
          updated_at: string
          user_agent: string | null
          venue_type: Database["public"]["Enums"]["wego_venue_type"]
        }
        Insert: {
          additional_notes?: string | null
          contact_name: string
          contact_title?: string | null
          created_at?: string
          electricity_available: boolean
          email: string
          email_error?: string | null
          email_sent?: boolean
          event_address: string
          event_city: string
          event_county?: string | null
          event_date: string
          event_end_time: string
          event_name: string
          event_start_time: string
          expected_attendance: number
          id?: string
          ip_hash?: string | null
          onsite_contact_name: string
          onsite_contact_phone: string
          organization_name: string
          parking_level_accessible: boolean
          phone: string
          services_other_detail?: string | null
          services_requested?: string[]
          setup_instructions?: string | null
          space_for_unit: boolean
          status?: Database["public"]["Enums"]["wego_request_status"]
          status_notes?: string | null
          status_updated_at?: string | null
          status_updated_by?: string | null
          updated_at?: string
          user_agent?: string | null
          venue_type: Database["public"]["Enums"]["wego_venue_type"]
        }
        Update: {
          additional_notes?: string | null
          contact_name?: string
          contact_title?: string | null
          created_at?: string
          electricity_available?: boolean
          email?: string
          email_error?: string | null
          email_sent?: boolean
          event_address?: string
          event_city?: string
          event_county?: string | null
          event_date?: string
          event_end_time?: string
          event_name?: string
          event_start_time?: string
          expected_attendance?: number
          id?: string
          ip_hash?: string | null
          onsite_contact_name?: string
          onsite_contact_phone?: string
          organization_name?: string
          parking_level_accessible?: boolean
          phone?: string
          services_other_detail?: string | null
          services_requested?: string[]
          setup_instructions?: string | null
          space_for_unit?: boolean
          status?: Database["public"]["Enums"]["wego_request_status"]
          status_notes?: string | null
          status_updated_at?: string | null
          status_updated_by?: string | null
          updated_at?: string
          user_agent?: string | null
          venue_type?: Database["public"]["Enums"]["wego_venue_type"]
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
      is_admin_or_editor: { Args: { _user_id: string }; Returns: boolean }
      is_security_tester: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "editor" | "security_tester"
      wego_request_status:
        | "new"
        | "under_review"
        | "need_more_information"
        | "approved"
        | "denied"
        | "scheduled"
        | "completed"
        | "cancelled"
      wego_venue_type: "indoor" | "outdoor" | "both"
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
      app_role: ["admin", "moderator", "user", "editor", "security_tester"],
      wego_request_status: [
        "new",
        "under_review",
        "need_more_information",
        "approved",
        "denied",
        "scheduled",
        "completed",
        "cancelled",
      ],
      wego_venue_type: ["indoor", "outdoor", "both"],
    },
  },
} as const
