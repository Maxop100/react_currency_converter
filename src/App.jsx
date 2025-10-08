import { useState } from "react";
import { currencyConverter } from "./api/postApi";

/* eslint-disable react/no-unknown-property */
const App = () => {
  const [amount, setAmount] = useState(0); // Amount to convert
  const [fromCurrency, setFromCurrency] = useState("USD"); // Base currency
  const [toCurrency, setToCurrency] = useState("INR"); // Target currency
  const [convertedAmount, setConvertedAmount] = useState(null); // Converted value
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Error state

  // handleConverCurrency
  const handleConvertCurrency = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await currencyConverter(fromCurrency, toCurrency, amount);
      const { conversion_result } = await res.data;
      setLoading(false);
      setConvertedAmount(conversion_result);
    } catch (error) {
      setError("Error fetching conversion rate");
      console.error(error);
    }
  };

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md border border-gray-200">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Currency Converter
        </h1>

        {/* Amount Input */}
        <div className="mb-6">
          <label
            htmlFor="currency_amount"
            className="block text-gray-700 font-medium mb-2"
          >
            Amount:
          </label>
          <input
            type="number"
            id="currency_amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Currency Selectors */}
        <div className="flex justify-between gap-4 mb-6">
          <div className="w-1/2">
            <label className="block text-gray-700 font-medium mb-2">
              From:
            </label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="INR">INR</option>
              <option value="GBP">GBP</option>
              <option value="AUD">AUD</option>
            </select>
          </div>

          <div className="w-1/2">
            <label className="block text-gray-700 font-medium mb-2">
              To:
            </label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option value="INR">INR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="AUD">AUD</option>
            </select>
          </div>
        </div>

        {/* Convert Button */}
        <button
          disabled={loading || amount <= 0}
          onClick={handleConvertCurrency}
          className={`w-full py-3 rounded-lg text-white font-semibold transition-all duration-300 ${
            loading || amount <= 0
              ? "bg-blue-300 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 shadow-md"
          }`}
        >
          {loading ? "Converting..." : "Convert"}
        </button>

        <hr className="my-6 border-gray-300" />

        {/* Converted Amount */}
        {convertedAmount && (
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-800">
              {amount} {fromCurrency} ={" "}
              <span className="text-blue-600 font-bold">
                {convertedAmount.toFixed(2)} {toCurrency}
              </span>
            </h2>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <p className="text-red-500 text-center mt-4 font-medium">{error}</p>
        )}
      </div>
    </section>
  );
};

export default App;
