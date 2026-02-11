/**
 * API Configuration for DeepTrust AI
 * Google Fact Check Tools API integration
 */

export const API_CONFIG = {
  google: {
    clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '1055651206555-9ga6mc14gsiktf6uag6om08vj4nld4m9.apps.googleusercontent.com',
    factCheckService: import.meta.env.VITE_FACT_CHECK_API_SERVICE || 'factchecktools.googleapis.com',
    apiKey: import.meta.env.VITE_GOOGLE_API_KEY || '',
  },
  endpoints: {
    factCheck: 'https://factchecktools.googleapis.com/v1alpha1/claims:search',
  }
};
