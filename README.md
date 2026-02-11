
  # DeepTrust AI Web App UI

  This is a code bundle for DeepTrust AI Web App UI. The original project is available at https://www.figma.com/design/28K4s39RkSWzDM9gXGkVfy/DeepTrust-AI-Web-App-UI.

  ## Features

  - **Fact-Checking**: Verify claims using Google Fact Check Tools API
  - **AI Research**: Enhanced research capabilities with Tavily AI when fact-checks aren't available
  - **Deepfake Detection UI**: Visual interface for media analysis (demo mode)
  - **Analytics Dashboard**: Comprehensive reporting and visualization

  ## API Configuration

  The application uses two APIs for fact-checking and research:

  ### Google Fact Check Tools API
  - Returns verified fact-checks from professional organizations
  - Best for well-documented claims

  ### Tavily Research API
  - AI-powered research and analysis
  - Automatically used as fallback when Google Fact Check has no results
  - Provides real-time web research with sources

  ## Setup

  1. Install dependencies:
  ```bash
  npm i
  ```

  2. Configure API keys in `.env`:
  ```env
  VITE_GOOGLE_API_KEY=your_google_api_key
  VITE_TAVILY_API_KEY=your_tavily_api_key
  ```

  3. Start the development server:
  ```bash
  npm run dev
  ```

  ## Getting API Keys

  - **Google Fact Check API**: https://console.cloud.google.com/ - Enable Fact Check Tools API
  - **Tavily API**: https://app.tavily.com/home - Sign up for a free account

  ## Note

  Currently, only the **Fact Check** feature is fully functional with real API backends. Other deepfake detection features display demo data for UI demonstration purposes.
  