/**
 * Fact Check Service
 * Integrates with Google Fact Check Tools API
 */

import { API_CONFIG } from '../config/api';

export interface FactCheckClaim {
  text: string;
  claimant?: string;
  claimDate?: string;
  claimReview?: Array<{
    publisher: {
      name: string;
      site?: string;
    };
    url: string;
    title: string;
    reviewDate?: string;
    textualRating: string;
    languageCode: string;
  }>;
}

export interface FactCheckResponse {
  claims: FactCheckClaim[];
  nextPageToken?: string;
}

/**
 * Search for fact checks on a given query
 * @param query - The text query to search for
 * @param apiKey - Google API key with Fact Check Tools API enabled
 * @param options - Additional search options
 */
export async function searchFactChecks(
  query: string,
  apiKey: string,
  options?: {
    languageCode?: string;
    pageSize?: number;
    pageToken?: string;
  }
): Promise<FactCheckResponse> {
  const params = new URLSearchParams({
    query,
    key: apiKey,
  });

  if (options?.languageCode) {
    params.append('languageCode', options.languageCode);
  }
  
  if (options?.pageSize) {
    params.append('pageSize', options.pageSize.toString());
  }
  
  if (options?.pageToken) {
    params.append('pageToken', options.pageToken);
  }

  try {
    const response = await fetch(
      `${API_CONFIG.endpoints.factCheck}?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error(`Fact check API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching fact checks:', error);
    throw error;
  }
}

/**
 * Analyze media content for fact-checking
 * Extracts key claims and searches for related fact checks
 */
export async function analyzeMediaForFactChecks(
  content: string,
  apiKey: string
): Promise<FactCheckClaim[]> {
  // Extract key claims from the content
  // For now, we'll search the entire content
  // In production, you'd want to use NLP to extract specific claims
  
  try {
    const result = await searchFactChecks(content, apiKey, {
      pageSize: 10,
    });

    return result.claims || [];
  } catch (error) {
    console.error('Error analyzing media for fact checks:', error);
    return [];
  }
}

/**
 * Get credibility rating from textual rating
 */
export function getCredibilityScore(textualRating: string): number {
  const rating = textualRating.toLowerCase();
  
  if (rating.includes('true') || rating.includes('accurate')) return 90;
  if (rating.includes('mostly true') || rating.includes('mostly accurate')) return 75;
  if (rating.includes('mixture') || rating.includes('half true')) return 50;
  if (rating.includes('mostly false') || rating.includes('misleading')) return 25;
  if (rating.includes('false') || rating.includes('pants on fire')) return 10;
  
  return 50; // Default neutral score
}
