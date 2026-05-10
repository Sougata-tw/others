"use client";
import { useState } from "react";

const productsList = [
  "chocolate",
  "gift",
  "rose",
  "flower",
  "perfume",
  "teddy",
  "card",
  "ring",
  "jewelry",
  "cake",
  "jacket",
  "heater",
  "sweater",
  "sunscreen",
  "fan",
  "cooler",
  "umbrella",
  "raincoat"
];

interface ChatMessage {
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function Home() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [result, setResult] = useState<{
    stock_more?: string[];
    stock_less?: string[];
    normal?: string[];
    reason?: string;
  } | null>(null);

  const handleProductToggle = (product: string) => {
    setSelectedProducts(prev => 
      prev.includes(product)
        ? prev.filter(p => p !== product)
        : [...prev, product]
    );
  };

  const handleSubmit = async () => {
    if (selectedProducts.length === 0) return;

    setLoading(true);
    setResult(null);

    // Add user message to chat
    const userMessage: ChatMessage = {
      type: "user",
      content: `Analyze stock recommendations for: ${selectedProducts.join(", ")}`,
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, userMessage]);

    const res = await fetch("/api/recomended", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        products: selectedProducts,
        month: new Date().toLocaleString("default", { month: "long" }),
        location: "India",
      }),
    });

    const data = await res.json();
    setResult(data);

    // Add assistant response to chat
    const assistantMessage: ChatMessage = {
      type: "assistant",
      content: formatAnalyticsMessage(data),
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, assistantMessage]);

    setLoading(false);
  };

  const formatAnalyticsMessage = (data: typeof result) => {
    if (!data) return "";
    
    let message = `📊 **Stock Analytics Report**\n\n`;
    
    if (data.stock_more && data.stock_more.length > 0) {
      message += `📈 **Stock More** (${data.stock_more.length} items):\n`;
      message += data.stock_more.map(p => `  • ${p.charAt(0).toUpperCase() + p.slice(1)}`).join("\n");
      message += `\n\n`;
    }
    
    if (data.stock_less && data.stock_less.length > 0) {
      message += `📉 **Stock Less** (${data.stock_less.length} items):\n`;
      message += data.stock_less.map(p => `  • ${p.charAt(0).toUpperCase() + p.slice(1)}`).join("\n");
      message += `\n\n`;
    }
    
    if (data.normal && data.normal.length > 0) {
      message += `⚖️ **Normal Stock** (${data.normal.length} items):\n`;
      message += data.normal.map(p => `  • ${p.charAt(0).toUpperCase() + p.slice(1)}`).join("\n");
      message += `\n\n`;
    }
    
    if (data.reason) {
      message += `💡 **Insight:** ${data.reason}`;
    }
    
    return message;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            📦 AI Stock Recommender
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Intelligent inventory management powered by seasonal analytics
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Product Selection */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
                Select Products
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Choose products to analyze ({selectedProducts.length} selected)
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 max-h-[400px] overflow-y-auto pr-2">
              {productsList.map((product) => (
                <label
                  key={product}
                  className={`
                    flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all
                    ${selectedProducts.includes(product)
                      ? "bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-400 shadow-md"
                      : "bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500"
                    }
                  `}
                >
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product)}
                    onChange={() => handleProductToggle(product)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200 capitalize">
                    {product}
                  </span>
                </label>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              disabled={selectedProducts.length === 0 || loading}
              className={`
                w-full py-3 px-6 rounded-lg font-semibold text-white transition-all
                ${selectedProducts.length === 0 || loading
                  ? "bg-slate-400 dark:bg-slate-600 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                }
              `}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </span>
              ) : (
                "Get Recommendation"
              )}
            </button>
          </div>

          {/* Right Panel - Chat Analytics */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg flex flex-col h-[600px]">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-1">
                Analytics Chat
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Real-time stock recommendations and insights
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-center">
                  <div>
                    <div className="text-6xl mb-4">💬</div>
                    <p className="text-slate-500 dark:text-slate-400">
                      Select products and get recommendations to see analytics here
                    </p>
                  </div>
                </div>
              ) : (
                chatMessages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`
                        max-w-[80%] rounded-2xl px-4 py-3 shadow-md
                        ${message.type === "user"
                          ? "bg-blue-600 text-white rounded-br-sm"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white rounded-bl-sm"
                        }
                      `}
                    >
                      <div className="text-sm whitespace-pre-line">
                        {message.content.split("**").map((part, i) => 
                          i % 2 === 1 ? (
                            <strong key={i}>{part}</strong>
                          ) : (
                            part
                          )
                        )}
                      </div>
                      <div className={`text-xs mt-2 ${message.type === "user" ? "text-blue-100" : "text-slate-500 dark:text-slate-400"}`}>
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))
              )}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 dark:bg-slate-700 rounded-2xl rounded-bl-sm px-4 py-3 shadow-md">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Analyzing your products...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats (if result exists) */}
        {result && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {result.stock_more && result.stock_more.length > 0 && (
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-4 border border-green-200 dark:border-green-700">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">📈</span>
                  <h3 className="font-semibold text-green-900 dark:text-green-200">Stock More</h3>
                </div>
                <p className="text-2xl font-bold text-green-700 dark:text-green-300">{result.stock_more.length}</p>
                <p className="text-sm text-green-600 dark:text-green-400 mt-1">items recommended</p>
              </div>
            )}
            {result.stock_less && result.stock_less.length > 0 && (
              <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 rounded-xl p-4 border border-red-200 dark:border-red-700">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">📉</span>
                  <h3 className="font-semibold text-red-900 dark:text-red-200">Stock Less</h3>
                </div>
                <p className="text-2xl font-bold text-red-700 dark:text-red-300">{result.stock_less.length}</p>
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">items recommended</p>
              </div>
            )}
            {result.normal && result.normal.length > 0 && (
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4 border border-blue-200 dark:border-blue-700">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">⚖️</span>
                  <h3 className="font-semibold text-blue-900 dark:text-blue-200">Normal Stock</h3>
                </div>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{result.normal.length}</p>
                <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">items recommended</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
