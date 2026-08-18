import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  X,
  Send,
  Loader2,
  ShoppingBag,
  Plus,
  Check,
  ArrowRight,
  AlertCircle,
  HelpCircle,
  RotateCcw,
  Tag,
  Leaf,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { fetchAiShoppingRecommendations } from '../services/aiShoppingService';
import { Product, AiRecommendation } from '../types';

const SUGGESTION_CHIPS = [
  'Quick salad',
  'Breakfast fruits',
  'Herbs for pasta',
  'Vegetables for dinner',
];

export const AiAssistantModal: React.FC = () => {
  const {
    isAiAssistantOpen,
    setIsAiAssistantOpen,
    aiAssistantQuery,
    setAiAssistantQuery,
    addToCart,
    cart,
    setActivePage,
  } = useCart();

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<AiRecommendation[]>([]);
  const [followUpQuestion, setFollowUpQuestion] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [addedAllSuccess, setAddedAllSuccess] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Sync initial query if passed through context
  useEffect(() => {
    if (isAiAssistantOpen) {
      if (aiAssistantQuery) {
        setInputQuery(aiAssistantQuery);
        handleSearch(aiAssistantQuery);
        setAiAssistantQuery('');
      } else {
        setTimeout(() => {
          inputRef.current?.focus();
        }, 150);
      }
    } else {
      setValidationError(null);
    }
  }, [isAiAssistantOpen]);

  const handleSearch = async (queryToSearch?: string) => {
    const textToSearch = (queryToSearch !== undefined ? queryToSearch : inputQuery).trim();

    // Client-side validation
    if (!textToSearch) {
      setValidationError('Please enter what you are shopping for.');
      inputRef.current?.focus();
      return;
    }

    if (textToSearch.length > 500) {
      setValidationError('Please shorten your request to 500 characters or less.');
      return;
    }

    setValidationError(null);
    setErrorMessage(null);
    setIsLoading(true);
    setHasSearched(true);
    setAddedAllSuccess(false);

    try {
      const result = await fetchAiShoppingRecommendations(textToSearch);

      if (result.error && result.recommendations.length === 0 && !result.message) {
        setErrorMessage(result.message || "We couldn't generate suggestions right now. Please try again.");
        setResponseMessage(null);
        setRecommendations([]);
      } else {
        setResponseMessage(result.message);
        setRecommendations(result.recommendations || []);
        setFollowUpQuestion(result.followUpQuestion || null);
        if (result.error && result.recommendations.length === 0) {
          setErrorMessage(result.message);
        }
      }
    } catch {
      setErrorMessage("We couldn't generate suggestions right now. Please try again.");
      setResponseMessage(null);
      setRecommendations([]);
    } finally {
      setIsLoading(false);
      // Scroll smoothly to results
      setTimeout(() => {
        scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  const handleChipClick = (chip: string) => {
    setInputQuery(chip);
    setValidationError(null);
    handleSearch(chip);
  };

  const handleAddAllToBasket = () => {
    const inStockItems = recommendations.filter((rec) => rec.product.availability);
    if (inStockItems.length === 0) return;

    inStockItems.forEach((rec) => {
      addToCart(rec.product, 1);
    });

    setAddedAllSuccess(true);
    setTimeout(() => {
      setAddedAllSuccess(false);
    }, 3000);
  };

  const handleBrowseCatalog = () => {
    setIsAiAssistantOpen(false);
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isAiAssistantOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E2704]/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsAiAssistantOpen(false)}
      />

      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        {/* Modal Dialog Card */}
        <div
          ref={scrollContainerRef}
          className="relative w-full max-w-2xl bg-[#FCFDF7] rounded-[28px] shadow-2xl border border-[#4F7A0B]/20 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-assistant-title"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 bg-white border-b border-[#4F7A0B]/10 flex items-start justify-between relative">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#4F7A0B] to-[#FF6B01] p-0.5 shadow-sm flex items-center justify-center">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-[#4F7A0B]">
                  <Sparkles className="w-5 h-5 text-[#FF6B01]" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 id="ai-assistant-title" className="text-lg sm:text-xl font-extrabold text-[#354B00] tracking-tight">
                    AI Shopping Assistant
                  </h2>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#FF6B01]/10 text-[#FF6B01] border border-[#FF6B01]/20">
                    Gemini 3.6
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Tell us what you're shopping for and we'll help you explore products from the Root &amp; Basket catalog.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsAiAssistantOpen(false)}
              className="p-2 rounded-xl text-gray-400 hover:text-[#354B00] hover:bg-gray-100 transition cursor-pointer"
              aria-label="Close AI Assistant"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Input Section */}
          <div className="p-5 sm:p-6 bg-[#FCFDF7] border-b border-[#4F7A0B]/10">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={inputQuery}
                onChange={(e) => {
                  setInputQuery(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                onKeyDown={handleKeyDown}
                placeholder="What are you shopping for? (e.g. ingredients for a simple salad)"
                className={`w-full pl-4 pr-12 py-3.5 rounded-2xl bg-white border ${
                  validationError ? 'border-red-400 focus:ring-red-300' : 'border-gray-200 focus:border-[#4F7A0B] focus:ring-[#4F7A0B]/20'
                } text-sm font-medium text-[#1E2704] placeholder:text-gray-400 shadow-xs focus:outline-hidden focus:ring-3 transition`}
                disabled={isLoading}
              />
              <button
                onClick={() => handleSearch()}
                disabled={isLoading || !inputQuery.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#4F7A0B] text-white hover:bg-[#354B00] disabled:bg-gray-200 disabled:text-gray-400 transition cursor-pointer shadow-xs"
                aria-label="Submit search"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>

            {validationError && (
              <p className="mt-2 text-xs text-red-600 flex items-center gap-1 font-medium animate-in fade-in">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{validationError}</span>
              </p>
            )}

            {/* Quick Suggestion Chips */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-gray-500 mr-1 flex items-center gap-1">
                <Tag className="w-3 h-3 text-[#FF6B01]" />
                Try:
              </span>
              {SUGGESTION_CHIPS.map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleChipClick(chip)}
                  disabled={isLoading}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-white hover:bg-[#4F7A0B]/10 hover:text-[#354B00] hover:border-[#4F7A0B]/30 text-gray-600 border border-gray-200 transition cursor-pointer disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Body / Results Section */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            {/* Loading State */}
            {isLoading && (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-[#4F7A0B]/10 flex items-center justify-center text-[#4F7A0B] animate-pulse">
                    <Sparkles className="w-7 h-7 text-[#FF6B01] animate-spin" style={{ animationDuration: '3s' }} />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-extrabold text-[#354B00]">Finding products for you...</p>
                  <p className="text-xs text-gray-500">Exploring the fresh Root &amp; Basket catalog</p>
                </div>
              </div>
            )}

            {/* Initial Welcome State (Before any search) */}
            {!isLoading && !hasSearched && (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#4F7A0B]/10 flex items-center justify-center mx-auto text-[#4F7A0B]">
                  <ShoppingBag className="w-6 h-6 text-[#4F7A0B]" />
                </div>
                <div className="max-w-md mx-auto space-y-1">
                  <p className="text-sm font-bold text-[#354B00]">Search using everyday language</p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Ask for recipe ideas, meal components, flavor pairings, or dietary preferences. We'll match only verified items currently in our local inventory.
                  </p>
                </div>
              </div>
            )}

            {/* Error State */}
            {!isLoading && errorMessage && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-3">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-amber-900">{errorMessage}</p>
                    <p className="text-[11px] text-amber-700">
                      You can try rephrasing your request, selecting a quick suggestion chip, or browsing the full catalog.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => handleSearch()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-bold text-amber-900 hover:bg-amber-100/50 transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Try Again
                  </button>
                  <button
                    onClick={handleBrowseCatalog}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#4F7A0B] text-white text-xs font-bold hover:bg-[#354B00] transition cursor-pointer"
                  >
                    Browse Products
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Results Display */}
            {!isLoading && hasSearched && !errorMessage && (
              <div className="space-y-5 animate-in fade-in duration-300">
                {/* AI Response Card */}
                {responseMessage && (
                  <div className="p-4 rounded-2xl bg-white border border-[#4F7A0B]/15 shadow-xs space-y-2">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-[#4F7A0B]">
                      <Sparkles className="w-4 h-4 text-[#FF6B01]" />
                      <span>Root &amp; Basket Assistant</span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed font-normal">{responseMessage}</p>

                    {followUpQuestion && (
                      <div className="mt-2 pt-2 border-t border-gray-100 flex items-start gap-1.5 text-xs text-[#354B00] font-medium">
                        <HelpCircle className="w-3.5 h-3.5 text-[#FF6B01] shrink-0 mt-0.5" />
                        <span>{followUpQuestion}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Recommendations List */}
                {recommendations.length > 0 ? (
                  <div className="space-y-3">
                    {/* Header + Add All Button */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-[#354B00]">
                          Recommended Products ({recommendations.length})
                        </span>
                      </div>

                      <button
                        onClick={handleAddAllToBasket}
                        disabled={addedAllSuccess}
                        className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-xl transition cursor-pointer shadow-xs ${
                          addedAllSuccess
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#FF6B01] hover:bg-[#E55F00] text-white'
                        }`}
                      >
                        {addedAllSuccess ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added to Basket!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add All to Basket</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Product Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {recommendations.map((rec) => {
                        const inCartCount =
                          cart.find((item) => item.product.id === rec.product.id)?.quantity || 0;

                        return (
                          <div
                            key={rec.product.id}
                            className="bg-white rounded-2xl p-3.5 border border-gray-200 hover:border-[#4F7A0B]/40 transition shadow-xs flex flex-col justify-between"
                          >
                            {/* Product Header Info */}
                            <div className="flex gap-3">
                              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                                <img
                                  src={rec.product.image}
                                  alt={rec.product.name}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5 mb-1">
                                  <span className="text-[10px] font-bold text-gray-500 uppercase">
                                    {rec.product.category}
                                  </span>
                                  {rec.product.organicCertified && (
                                    <span className="inline-flex items-center gap-0.5 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full bg-[#4F7A0B]/10 text-[#4F7A0B]">
                                      <Leaf className="w-2.5 h-2.5" />
                                      Organic
                                    </span>
                                  )}
                                </div>
                                <h4 className="text-xs font-extrabold text-[#354B00] truncate">
                                  {rec.product.name}
                                </h4>
                                <div className="flex items-baseline gap-1 mt-0.5">
                                  <span className="text-xs font-extrabold text-[#FF6B01]">
                                    ${rec.product.price.toFixed(2)}
                                  </span>
                                  <span className="text-[10px] text-gray-500 font-medium">
                                    / {rec.product.unit}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Reason Highlight */}
                            <div className="mt-2.5 p-2 rounded-xl bg-[#FCFDF7] border border-[#4F7A0B]/10 text-[11px] text-gray-600 leading-snug">
                              <span className="font-bold text-[#4F7A0B] mr-1">Match:</span>
                              {rec.reason}
                            </div>

                            {/* Action Button */}
                            <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between">
                              <span className="text-[10px] font-medium text-gray-500">
                                {rec.product.availability ? (
                                  <span className="text-emerald-700 font-bold">In Stock</span>
                                ) : (
                                  <span className="text-gray-400">Out of Stock</span>
                                )}
                              </span>

                              <button
                                onClick={() => addToCart(rec.product, 1)}
                                disabled={!rec.product.availability}
                                className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-xl transition cursor-pointer ${
                                  inCartCount > 0
                                    ? 'bg-[#4F7A0B]/15 text-[#354B00] border border-[#4F7A0B]/30 hover:bg-[#4F7A0B]/25'
                                    : 'bg-[#4F7A0B] text-white hover:bg-[#354B00]'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                              >
                                {inCartCount > 0 ? (
                                  <>
                                    <Check className="w-3 h-3 text-[#4F7A0B]" />
                                    <span>{inCartCount} in Basket</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus className="w-3 h-3" />
                                    <span>Add</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  /* No Matching Products Case */
                  <div className="p-6 rounded-2xl bg-white border border-gray-200 text-center space-y-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mx-auto text-gray-400">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 max-w-sm mx-auto">
                      <p className="text-xs font-bold text-[#354B00]">No exact catalog matches</p>
                      <p className="text-[11px] text-gray-500 leading-relaxed">
                        We couldn't match products in our local catalog for that specific query. Try searching for fresh vegetables, fruits, or culinary herbs.
                      </p>
                    </div>
                    <button
                      onClick={handleBrowseCatalog}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4F7A0B] text-white text-xs font-bold hover:bg-[#354B00] transition cursor-pointer shadow-xs"
                    >
                      Browse All Products
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-3.5 sm:p-4 bg-white border-t border-[#4F7A0B]/10 flex items-center justify-between text-xs text-gray-500">
            <span className="text-[11px]">
              Root &amp; Basket AI recommends verified local stock only.
            </span>
            <button
              onClick={() => setIsAiAssistantOpen(false)}
              className="font-bold text-[#354B00] hover:underline cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
