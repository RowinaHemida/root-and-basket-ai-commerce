import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { PRODUCTS_DATA } from './src/data/products.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Compact, safe catalog summary sent to Gemini
const catalogSummary = PRODUCTS_DATA.map((product) => ({
  id: product.id,
  name: product.name,
  category: product.category,
  price: `$${product.price.toFixed(2)} / ${product.unit}`,
  description: product.shortDescription,
  available: product.availability,
  organic: product.organicCertified,
  origin: product.origin,
  nutritionalHighlights: product.nutritionalHighlights.join(', '),
}));

// AI Shopping Assistant Endpoint
app.post('/api/ai/shop-assistant', async (req: Request, res: Response): Promise<void> => {
  try {
    const { request: userRequest } = req.body;

    // Input Validation
    if (!userRequest || typeof userRequest !== 'string') {
      res.status(400).json({
        error: 'Invalid input',
        message: 'Please provide a valid shopping request.',
      });
      return;
    }

    const trimmedRequest = userRequest.trim();
    if (trimmedRequest.length === 0) {
      res.status(400).json({
        error: 'Empty input',
        message: 'Please enter what you are looking for.',
      });
      return;
    }

    if (trimmedRequest.length > 500) {
      res.status(400).json({
        error: 'Input too long',
        message: 'Your request is too long. Please keep it under 500 characters.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Graceful fallback if no API key is configured
      res.status(503).json({
        error: 'API unavailable',
        message: 'The AI shopping assistant is temporarily unavailable. Please browse our catalog directly.',
      });
      return;
    }

    const systemInstruction = `You are the Root & Basket shopping assistant.
Help users discover products only from the provided Root & Basket catalog.
Never invent products, prices, availability, discounts, ingredients, certifications, nutritional claims, medical claims, or company policies.
Recommend only product IDs that exist in the supplied catalog.
Keep recommendations concise, practical, and helpful.
Do not provide medical or dietary treatment advice.
If no products in the catalog match the user's request (for example, if they ask for chocolate cake, soda, meat, or items not in the catalog), explain politely in the message that Root & Basket does not currently carry those items, and set the recommendations array to empty.
If the request requires information not present in the catalog, clearly say so.`;

    const prompt = `Here is the current Root & Basket local product catalog:
${JSON.stringify(catalogSummary, null, 2)}

User request: "${trimmedRequest}"

Analyze the user's request and recommend matching products from the catalog above.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.2,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: {
              type: Type.STRING,
              description: 'A concise, friendly, helpful response explaining what matched or why no match was found.',
            },
            recommendations: {
              type: Type.ARRAY,
              description: 'Array of recommended products strictly from the provided catalog IDs.',
              items: {
                type: Type.OBJECT,
                properties: {
                  productId: {
                    type: Type.STRING,
                    description: 'The exact ID of the product from the catalog.',
                  },
                  reason: {
                    type: Type.STRING,
                    description: 'A short, clear sentence explaining why this product matches the request.',
                  },
                },
                required: ['productId', 'reason'],
              },
            },
            followUpQuestion: {
              type: Type.STRING,
              description: 'An optional short clarifying question or suggestion for the user, or empty string if not needed.',
            },
          },
          required: ['message', 'recommendations'],
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Empty response from model');
    }

    let parsedResult: {
      message: string;
      recommendations: Array<{ productId: string; reason: string }>;
      followUpQuestion?: string;
    };

    try {
      parsedResult = JSON.parse(responseText);
    } catch {
      throw new Error('Failed to parse model JSON output');
    }

    // STRICT VALIDATION LAYER:
    // Validate every returned productId against the actual local catalog (PRODUCTS_DATA).
    // Discard any invalid or non-existent product IDs.
    const validatedRecommendations = (parsedResult.recommendations || [])
      .map((rec) => {
        const foundProduct = PRODUCTS_DATA.find((p) => p.id === rec.productId);
        if (!foundProduct) {
          return null;
        }
        return {
          product: foundProduct,
          reason: typeof rec.reason === 'string' ? rec.reason : 'Matches your shopping request.',
        };
      })
      .filter((rec): rec is { product: (typeof PRODUCTS_DATA)[0]; reason: string } => rec !== null);

    let finalMessage = parsedResult.message || '';
    if (validatedRecommendations.length === 0 && !finalMessage) {
      finalMessage = "I couldn't find a strong match in the current Root & Basket catalog. Try another request or browse all products.";
    }

    res.json({
      message: finalMessage,
      recommendations: validatedRecommendations,
      followUpQuestion: parsedResult.followUpQuestion || null,
    });
  } catch (error) {
    // Safe error response without exposing internal errors, stack traces, or secrets
    console.error('Error in /api/ai/shop-assistant:', error instanceof Error ? error.message : 'Unknown error');
    res.status(500).json({
      error: 'Generation failed',
      message: "We couldn't generate suggestions right now. Please try again.",
    });
  }
});

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'Root & Basket API' });
});

// Start Server and Vite Middleware
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Root & Basket server running on http://0.0.0.0:${PORT}`);
  });
}

start();
