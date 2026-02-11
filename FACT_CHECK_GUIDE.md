# Google Fact Check Tools API Integration

This document explains how to use the Google Fact Check Tools API integration in DeepTrust AI.

## Setup

### 1. Get a Google API Key

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Fact Check Tools API**:
   - Navigate to **APIs & Services** > **Library**
   - Search for "Fact Check Tools API"
   - Click **Enable**
4. Create credentials:
   - Go to **APIs & Services** > **Credentials**
   - Click **Create Credentials** > **API Key**
   - Copy your API key

### 2. Configure the Application

The Google OAuth Client ID is already configured in the `.env` file:

```
VITE_GOOGLE_CLIENT_ID=1055651206555-9ga6mc14gsiktf6uag6om08vj4nld4m9.apps.googleusercontent.com
VITE_FACT_CHECK_API_SERVICE=factchecktools.googleapis.com
```

## Using the Fact Check Feature

### Accessing the Fact Check Page

1. Navigate to `/fact-check` or click the "Fact Check Claims" button on the landing page
2. Click "Fact Check" in the sidebar navigation

### Verifying Claims

1. **Enter Your API Key**: Paste your Google API key in the API Key field
   - The key is only stored in your browser session for security
   - You'll need to re-enter it each time you reload the page

2. **Enter a Claim**: Type or paste the claim you want to verify in the search box
   - Example: "The Earth is flat"
   - Example: "Vaccines cause autism"
   - Example: "Climate change is a hoax"

3. **Click Search**: The application will query the Fact Check Tools API

4. **View Results**: The results will show:
   - The original claim and claimant
   - Fact-check reviews from various publishers
   - Ratings (True, False, Misleading, etc.)
   - Links to full fact-check articles

## API Configuration

The API configuration is located in `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  google: {
    clientId: '1055651206555-9ga6mc14gsiktf6uag6om08vj4nld4m9.apps.googleusercontent.com',
    factCheckService: 'factchecktools.googleapis.com',
  },
  endpoints: {
    factCheck: 'https://factchecktools.googleapis.com/v1alpha1/claims:search',
  }
};
```

## Fact Check Service API

The fact check service (`src/services/factCheckService.ts`) provides the following functions:

### `searchFactChecks(query, apiKey, options?)`

Search for fact checks on a given query.

**Parameters:**
- `query` (string): The text query to search for
- `apiKey` (string): Your Google API key
- `options` (optional):
  - `languageCode` (string): Filter by language (e.g., 'en', 'es')
  - `pageSize` (number): Number of results per page (default: 10)
  - `pageToken` (string): Token for pagination

**Returns:** `Promise<FactCheckResponse>`

**Example:**
```typescript
const results = await searchFactChecks(
  "Climate change",
  "YOUR_API_KEY",
  { pageSize: 5 }
);
```

### `analyzeMediaForFactChecks(content, apiKey)`

Analyze media content for fact-checking by extracting claims and searching for related fact checks.

**Parameters:**
- `content` (string): The content to analyze
- `apiKey` (string): Your Google API key

**Returns:** `Promise<FactCheckClaim[]>`

### `getCredibilityScore(textualRating)`

Convert a textual rating (e.g., "True", "False", "Misleading") to a numeric score (0-100).

**Parameters:**
- `textualRating` (string): The textual rating from the fact check

**Returns:** `number` (0-100)

## Security Notes

- **API Key Security**: The API key is entered by the user and stored only in the browser session
- **Never commit API keys**: Keep your `.env` file in `.gitignore`
- **Rate Limits**: Be aware of Google API rate limits and quotas
- **CORS**: Fact Check API requests are made directly from the browser

## Troubleshooting

### "Fact check API error" Message

- **Check your API key**: Make sure it's correct and has the Fact Check Tools API enabled
- **Verify API is enabled**: Ensure the Fact Check Tools API is enabled in your Google Cloud project
- **Check quotas**: Verify you haven't exceeded your API quota

### No Results Found

- Try rephrasing your query
- Some claims may not have fact-check articles available
- Try searching for more popular or widely discussed claims

### Rate Limiting

If you're making many requests, you may hit rate limits. Consider:
- Implementing request caching
- Adding delays between requests
- Upgrading your Google Cloud plan

## Resources

- [Fact Check Tools API Documentation](https://developers.google.com/fact-check/tools/api/reference/rest)
- [Google Cloud Console](https://console.cloud.google.com/)
- [ClaimReview Schema](https://schema.org/ClaimReview)
