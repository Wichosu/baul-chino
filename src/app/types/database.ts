export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

type Table<Row> = {
  Row: Row;
  Relationships: [];
};

// Hand-written replacement for the generated Supabase types. Only the tables
// the mock-test UI reads are described; the property paths match the old file
// so every `Database[...]` import keeps working.
export type Database = {
  mock_test: {
    Tables: {
      hsk_level: Table<{
        id: number;
        level: string;
      }>;
      mock_test: Table<{
        hsk_level: number | null;
        id: string;
        name: string;
      }>;
      listening_true_false: Table<{
        alt: string | null;
        answer: boolean;
        audio: string;
        id: number;
        image: string;
        imgFallback: string;
        mockTest: string;
        questionNumber: string;
        questionType: number;
        sectionType: number;
      }>;
      listening_match_image_audio: Table<{
        alt: Json | null;
        answer: Database['public']['Enums']['letter_range'];
        audio: string;
        id: number;
        img: string;
        imgFallback: string;
        mockTest: string;
        questionNumber: string;
        questionType: number;
        sectionType: number;
      }>;
      listening_match_image_audio_single_image: Table<{
        answer: Database['public']['Enums']['letter_range'];
        audio: string;
        id: number;
        image: number | null;
        mockTest: string;
        questionNumber: string;
        questionType: number;
        sectionType: number;
      }>;
      listening_select_phrase: Table<{
        answer: Database['public']['Enums']['letter_range'];
        audio: string;
        id: number;
        image: string;
        imageFallback: string;
        mockTest: string;
        questionNumber: string;
        questionType: number;
        sectionType: number;
      }>;
      reading_true_false: Table<{
        alt: string | null;
        answer: boolean;
        id: number;
        image: string;
        imageFallback: string;
        mockTest: string;
        questionNumber: string;
        questionType: number;
        sectionType: number;
      }>;
      reading_match_image: Table<{
        answer: Database['public']['Enums']['letter_range'];
        id: number;
        image: number;
        mockTest: string;
        questionNumber: string;
        questionType: number;
        sectionType: number;
        sentenceHanzi: string;
        sentencePinyin: string;
      }>;
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
  public: {
    Tables: { [_ in never]: never };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: {
      letter_range: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
    };
    CompositeTypes: { [_ in never]: never };
  };
};
