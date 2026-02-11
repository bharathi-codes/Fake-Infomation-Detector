/**
 * Tavily Research Service
 * AI-powered search and research API for fact-checking and verification
 */

import { API_CONFIG } from '../config/api';

export interface TavilySearchResult {
  title: string;
  url: string;
  content: string;
  score: number;
  published_date?: string;
}

export interface TavilyResponse {
  query: string;
  results: TavilySearchResult[];
  answer?: string;
  images?: string[];
  response_time: number;
}

/**
 * Search for information using Tavily AI
 * @param query - The search query
 * @param options - Additional search options
 */
export async function searchTavily(
  query: string,
  options?: {
    searchDepth?: 'basic' | 'advanced';
    includeAnswer?: boolean;
    includeImages?: boolean;
    maxResults?: number;
  }
): Promise<TavilyResponse> {
  const apiKey = API_CONFIG.tavily.apiKey;
  
  if (!apiKey) {
    throw new Error('Tavily API key not configured');
  }

  try {
    const response = await fetch(API_CONFIG.endpoints.tavilySearch, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        search_depth: options?.searchDepth || 'basic',
        include_answer: options?.includeAnswer ?? true,
        include_images: options?.includeImages ?? false,
        max_results: options?.maxResults || 5,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Tavily API error: ${response.statusText} - ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching from Tavily:', error);
    throw error;
  }
}

/**
 * Verify a claim using Tavily research
 * @param claim - The claim to verify
 */
export async function verifyClaimWithTavily(claim: string): Promise<{
  claim: string;
  answer: string;
  sources: TavilySearchResult[];
  confidence: number;
}> {
  try {
    const result = await searchTavily(claim, {
      searchDepth: 'advanced',
      includeAnswer: true,
      maxResults: 5,
    });

    // Calculate confidence based on result quality
    const avgScore = result.results.reduce((sum, r) => sum + r.score, 0) / result.results.length;
    const confidence = Math.round(avgScore * 100);

    return {
      claim,
      answer: result.answer || 'No definitive answer found',
      sources: result.results,
      confidence,
    };
  } catch (error) {
    console.error('Error verifying claim with Tavily:', error);
    throw error;
  }
}

/**
 * Research a topic in-depth
 * @param topic - The topic to research
 */
export async function researchTopic(topic: string): Promise<TavilyResponse> {
  return searchTavily(topic, {
    searchDepth: 'advanced',
    includeAnswer: true,
    includeImages: true,
    maxResults: 10,
  });
}
