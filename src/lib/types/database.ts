export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      mood_logs: {
        Row: {
          id: string;
          user_id: string;
          anxiety_level: number;
          mood: number;
          note: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          anxiety_level: number;
          mood: number;
          note?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          anxiety_level?: number;
          mood?: number;
          note?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      erp_tasks: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string;
          expected_anxiety: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description: string;
          expected_anxiety: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string;
          expected_anxiety?: number;
          created_at?: string;
        };
        Relationships: [];
      };
      erp_logs: {
        Row: {
          id: string;
          task_id: string;
          user_id: string;
          actual_anxiety: number;
          note: string | null;
          completed_at: string;
        };
        Insert: {
          id?: string;
          task_id: string;
          user_id: string;
          actual_anxiety: number;
          note?: string | null;
          completed_at?: string;
        };
        Update: {
          id?: string;
          task_id?: string;
          user_id?: string;
          actual_anxiety?: number;
          note?: string | null;
          completed_at?: string;
        };
        Relationships: [];
      };
      thought_records: {
        Row: {
          id: string;
          user_id: string;
          intrusive_thought: string;
          emotion: string;
          anxiety_level: number;
          cognitive_distortion: string[];
          rational_response: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          intrusive_thought: string;
          emotion: string;
          anxiety_level: number;
          cognitive_distortion: string[];
          rational_response: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          intrusive_thought?: string;
          emotion?: string;
          anxiety_level?: number;
          cognitive_distortion?: string[];
          rational_response?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      compulsion_types: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      compulsion_logs: {
        Row: {
          id: string;
          type_id: string;
          user_id: string;
          count: number;
          date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          type_id: string;
          user_id: string;
          count: number;
          date: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          type_id?: string;
          user_id?: string;
          count?: number;
          date?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
