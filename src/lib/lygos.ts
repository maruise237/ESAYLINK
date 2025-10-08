// Lygos API integration utilities
import type { LygosConfig, LygosPaymentRequest, LygosPaymentResponse } from '../types';

// Lygos API configuration
const LYGOS_API_BASE_URL = 'https://api.lygos.com'; // Replace with actual Lygos API URL
const LYGOS_API_VERSION = 'v1';

// Error types for Lygos API
export class LygosError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = 'LygosError';
  }
}

// Lygos API client
export class LygosClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey: string, baseUrl?: string) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl || `${LYGOS_API_BASE_URL}/${LYGOS_API_VERSION}`;
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`,
      'User-Agent': 'EsayLink/1.0'
    };

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers
      }
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new LygosError(
          errorData.message || `HTTP ${response.status}: ${response.statusText}`,
          errorData.code,
          response.status
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof LygosError) {
        throw error;
      }
      
      throw new LygosError(
        `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  // Validate API key
  async validateApiKey(): Promise<boolean> {
    try {
      await this.makeRequest('/auth/validate');
      return true;
    } catch (error) {
      console.error('Lygos API key validation failed:', error);
      return false;
    }
  }

  // Get account information
  async getAccountInfo(): Promise<{
    id: string;
    name: string;
    email: string;
    currency: string;
    balance?: number;
    status: string;
  }> {
    return this.makeRequest('/account');
  }

  // Create a payment link
  async createPaymentLink(request: LygosPaymentRequest): Promise<LygosPaymentResponse> {
    return this.makeRequest('/payments/links', {
      method: 'POST',
      body: JSON.stringify(request)
    });
  }

  // Get payment status
  async getPaymentStatus(paymentId: string): Promise<{
    id: string;
    status: 'pending' | 'completed' | 'failed' | 'cancelled';
    amount: number;
    currency: string;
    createdAt: string;
    completedAt?: string;
  }> {
    return this.makeRequest(`/payments/${paymentId}`);
  }

  // Get payment history
  async getPaymentHistory(options?: {
    limit?: number;
    offset?: number;
    status?: string;
    fromDate?: string;
    toDate?: string;
  }): Promise<{
    payments: Array<{
      id: string;
      amount: number;
      currency: string;
      status: string;
      createdAt: string;
      completedAt?: string;
      description?: string;
    }>;
    total: number;
    hasMore: boolean;
  }> {
    const params = new URLSearchParams();
    
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());
    if (options?.status) params.append('status', options.status);
    if (options?.fromDate) params.append('from_date', options.fromDate);
    if (options?.toDate) params.append('to_date', options.toDate);

    const queryString = params.toString();
    const endpoint = `/payments${queryString ? `?${queryString}` : ''}`;
    
    return this.makeRequest(endpoint);
  }
}

// Utility functions for Lygos integration
export const lygosUtils = {
  // Create a Lygos client instance
  createClient(apiKey: string): LygosClient {
    return new LygosClient(apiKey);
  },

  // Validate Lygos configuration
  async validateConfig(config: LygosConfig): Promise<{
    isValid: boolean;
    error?: string;
    accountInfo?: any;
  }> {
    try {
      if (!config.apiKey) {
        return {
          isValid: false,
          error: 'Clé API Lygos manquante'
        };
      }

      const client = new LygosClient(config.apiKey);
      
      // Validate API key
      const isValidKey = await client.validateApiKey();
      if (!isValidKey) {
        return {
          isValid: false,
          error: 'Clé API Lygos invalide'
        };
      }

      // Get account info
      const accountInfo = await client.getAccountInfo();
      
      return {
        isValid: true,
        accountInfo
      };
    } catch (error) {
      return {
        isValid: false,
        error: error instanceof LygosError 
          ? error.message 
          : 'Erreur lors de la validation de la configuration Lygos'
      };
    }
  },

  // Generate payment link for a specific amount
  async generatePaymentLink(
    apiKey: string,
    amount: number,
    currency: string = 'XOF',
    description?: string,
    metadata?: Record<string, any>
  ): Promise<{
    success: boolean;
    paymentUrl?: string;
    paymentId?: string;
    error?: string;
  }> {
    try {
      const client = new LygosClient(apiKey);
      
      const paymentRequest: LygosPaymentRequest = {
        amount,
        currency,
        description: description || 'Paiement EsayLink',
        metadata: {
          source: 'esaylink',
          ...metadata
        }
      };

      const response = await client.createPaymentLink(paymentRequest);
      
      return {
        success: true,
        paymentUrl: response.paymentUrl,
        paymentId: response.id
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof LygosError 
          ? error.message 
          : 'Erreur lors de la génération du lien de paiement'
      };
    }
  },

  // Format amount for display
  formatAmount(amount: number, currency: string = 'XOF'): string {
    const formatter = new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    });
    
    return formatter.format(amount);
  },

  // Parse Lygos webhook payload
  parseWebhookPayload(payload: any): {
    isValid: boolean;
    event?: string;
    paymentId?: string;
    status?: string;
    amount?: number;
    currency?: string;
    metadata?: Record<string, any>;
  } {
    try {
      if (!payload || typeof payload !== 'object') {
        return { isValid: false };
      }

      return {
        isValid: true,
        event: payload.event,
        paymentId: payload.data?.id,
        status: payload.data?.status,
        amount: payload.data?.amount,
        currency: payload.data?.currency,
        metadata: payload.data?.metadata
      };
    } catch {
      return { isValid: false };
    }
  },

  // Encrypt API key for storage (basic implementation)
  encryptApiKey(apiKey: string, userSecret: string): string {
    // This is a basic implementation - in production, use proper encryption
    const encoder = new TextEncoder();
    const data = encoder.encode(apiKey + userSecret);
    
    // Simple XOR encryption (replace with proper encryption in production)
    const encrypted = Array.from(data).map((byte, index) => 
      byte ^ userSecret.charCodeAt(index % userSecret.length)
    );
    
    return btoa(String.fromCharCode(...encrypted));
  },

  // Decrypt API key from storage (basic implementation)
  decryptApiKey(encryptedKey: string, userSecret: string): string {
    try {
      // This is a basic implementation - in production, use proper decryption
      const encrypted = Array.from(atob(encryptedKey)).map(char => char.charCodeAt(0));
      
      const decrypted = encrypted.map((byte, index) => 
        byte ^ userSecret.charCodeAt(index % userSecret.length)
      );
      
      const decoder = new TextDecoder();
      const decryptedString = decoder.decode(new Uint8Array(decrypted));
      
      // Remove the user secret from the end
      return decryptedString.slice(0, -userSecret.length);
    } catch {
      throw new Error('Impossible de déchiffrer la clé API');
    }
  },

  // Get supported currencies
  getSupportedCurrencies(): Array<{ code: string; name: string; symbol: string }> {
    return [
      { code: 'XOF', name: 'Franc CFA (BCEAO)', symbol: 'CFA' },
      { code: 'XAF', name: 'Franc CFA (BEAC)', symbol: 'CFA' },
      { code: 'EUR', name: 'Euro', symbol: '€' },
      { code: 'USD', name: 'Dollar américain', symbol: '$' }
    ];
  },

  // Validate payment amount
  validatePaymentAmount(amount: number, currency: string = 'XOF'): {
    isValid: boolean;
    error?: string;
  } {
    if (!amount || amount <= 0) {
      return {
        isValid: false,
        error: 'Le montant doit être supérieur à 0'
      };
    }

    // Set minimum amounts based on currency
    const minimumAmounts: Record<string, number> = {
      'XOF': 100, // 100 CFA
      'XAF': 100, // 100 CFA
      'EUR': 1,   // 1 EUR
      'USD': 1    // 1 USD
    };

    const minimum = minimumAmounts[currency] || 1;
    if (amount < minimum) {
      return {
        isValid: false,
        error: `Le montant minimum est ${minimum} ${currency}`
      };
    }

    // Set maximum amounts
    const maximumAmounts: Record<string, number> = {
      'XOF': 10000000, // 10M CFA
      'XAF': 10000000, // 10M CFA
      'EUR': 10000,    // 10K EUR
      'USD': 10000     // 10K USD
    };

    const maximum = maximumAmounts[currency] || 10000;
    if (amount > maximum) {
      return {
        isValid: false,
        error: `Le montant maximum est ${maximum} ${currency}`
      };
    }

    return { isValid: true };
  }
};

export default lygosUtils;