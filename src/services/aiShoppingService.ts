import { AiAssistantResponse } from '../types';

export async function fetchAiShoppingRecommendations(
  userRequest: string
): Promise<AiAssistantResponse> {
  const trimmed = userRequest.trim();
  if (!trimmed) {
    return {
      message: 'Please enter what you are shopping for.',
      recommendations: [],
      error: 'Empty request',
    };
  }

  try {
    const response = await fetch('/api/ai/shop-assistant', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ request: trimmed }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      const errorMessage =
        errorData?.message || "We couldn't generate suggestions right now. Please try again.";
      return {
        message: errorMessage,
        recommendations: [],
        error: errorData?.error || 'Request failed',
      };
    }

    const data: AiAssistantResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error contacting AI Shopping Assistant:', error);
    return {
      message: "We couldn't generate suggestions right now. Please try again.",
      recommendations: [],
      error: 'Network error',
    };
  }
}
