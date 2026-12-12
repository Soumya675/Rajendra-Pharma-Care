export interface ChatHistoryItem {
  sender: 'user' | 'assistant';
  text: string;
}

export const api = {
  async askAiAssistant(message: string, language: string = 'en', history: ChatHistoryItem[] = []): Promise<string> {
    try {
      const resp = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, language, history }),
      });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const data = await resp.json();
      return data.reply || data.fallback || 'I am here to assist with free home delivery orders, genuine medicines, and pharmacist guidance at Rajendra Pharma Care.';
    } catch (err) {
      console.warn('AI Assistant request failed, using safe fallback:', err);
      if (language === 'hi') {
        return 'नमस्कार! राजेन्द्र फार्मा केयर (शहीद नगर, भुवनेश्वर) में आपका स्वागत है। हम सभी दवाओं और हेल्थकेयर उत्पादों पर 20% तक छूट और मुफ़्त होम डिलीवरी देते हैं। कॉल करें: 8455087117 / 7008269332।';
      } else if (language === 'or') {
        return 'ନମସ୍କାର! ରାଜେନ୍ଦ୍ର ଫାର୍ମା କେୟାର୍ (ସହିଦ ନଗର, ଭୁବନେଶ୍ୱର) କୁ ସ୍ୱାଗତ। ଏଠାରେ ସମସ୍ତ ଔଷଧ ଓ ସାମଗ୍ରୀ ଉପରେ ୨୦% ପର୍ଯ୍ୟନ୍ତ ରିହାତି ଏବଂ ମାଗଣା ହୋମ୍ ଡେଲିଭରି ଉପଲବ୍ଧ। ଯୋଗାଯୋଗ: 8455087117 / 7008269332।';
      }
      return 'Namaskar! Welcome to Rajendra Pharma Care at Plot No-216, Street Number 6, E-Block, Saheed Nagar, Bhubaneswar, Odisha 751007. We provide FREE home delivery of all medicines and healthcare products with up to 20% savings, plus registered pharmacist consultation. Call 8455087117 / 7008269332.';
    }
  },

  async aiSmartSearch(query: string) {
    try {
      const resp = await fetch('/api/ai/smart-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      return data.result;
    } catch {
      return { intent: 'general', query };
    }
  },

  async classifyEnquiry(enquiryText: string, patientName?: string) {
    try {
      const resp = await fetch('/api/ai/classify-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enquiryText, patientName }),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return await resp.json();
    } catch {
      return {
        category: 'Prescription & Healthcare Delivery',
        urgency: 'Medium',
        extractedItems: ['Medicine / Product Order'],
        suggestedResponse: 'Thank you for contacting Rajendra Pharma Care. Our pharmacist consultant at Saheed Nagar will verify your items and arrange FREE doorstep home delivery shortly.'
      };
    }
  },

  async createRazorpayOrder(params: {
    amount: number;
    referenceType: 'Appointment' | 'Diagnostic' | 'MedicineOrder';
    referenceId: string;
    customerEmail?: string;
  }) {
    const resp = await fetch('/api/payment/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (!resp.ok) throw new Error('Order creation failed');
    return await resp.json();
  },

  async verifyRazorpayPayment(params: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    referenceType: string;
    referenceId: string;
  }) {
    const resp = await fetch('/api/payment/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (!resp.ok) throw new Error('Payment verification failed');
    return await resp.json();
  },

  async processRefund(paymentId: string, amount: number, reason: string) {
    const resp = await fetch('/api/payment/refund', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ paymentId, amount, reason }),
    });
    if (!resp.ok) throw new Error('Refund failed');
    return await resp.json();
  },

  async dispatchN8nWebhook(workflowId: string, workflowName: string, eventType: string, payload: Record<string, unknown>) {
    const resp = await fetch('/api/webhooks/n8n/dispatch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workflowId, workflowName, eventType, payload }),
    });
    return await resp.json();
  },

  async testApiIntegration(providerId: string) {
    const resp = await fetch('/api/integrations/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ providerId }),
    });
    return await resp.json();
  }
};
