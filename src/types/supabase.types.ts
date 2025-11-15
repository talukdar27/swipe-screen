// types/supabase.types.ts
export interface SupabaseClient {
    id: string;
    name: string;
    email: string;
    company_name: string;
    company_website: string;
    verified: boolean;
    profileImage: string;
    industry: string;
    location: string;
    rating: number;
    whyWorkForUs: string;
    reviewsCount: number;
  }

  export interface SupabaseProject {
    id: string;
    clientId: string;
    title: string;
    description: string;
    topics: string[];
    price: number;
    duration: string;
    perks: string[];
    deliverables: string[];
    applicants: number;
    status: string;
    date_posted: string;
    client: SupabaseClient;
  }

  // Utility functions for data transformation
  export const transformWhyWorkForUs = (whyWorkForUs: string): string[] => {
    if (!whyWorkForUs) return [];

    // Split by newlines and filter out empty strings
    return whyWorkForUs
      .split('\n')
      .map(item => item.trim())
      .filter(item => item !== '');
  };