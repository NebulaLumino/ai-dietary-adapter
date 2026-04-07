"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    recipeName: "",
    restrictionType: "",
    allergens: "",
    cuisinePreference: "",
    substitutionPreferences: "",
    nutritionalGoals: "",
    tasteAdjustment: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setOutput(data.result || "Error generating adapted recipe.");
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30">
            <span className="text-orange-400 text-sm font-medium">🍽️ AI × Food & Cooking</span>
          </div>
          <h1 className="text-4xl font-bold text-orange-400 mb-3">AI Dietary Adapter</h1>
          <p className="text-gray-400 text-lg">Adapt any recipe to your dietary needs — allergies, restrictions, and nutrition goals</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-300">Original Recipe or Dish Name</label>
              <input name="recipeName" value={form.recipeName} onChange={handleChange} required placeholder="e.g. Pad Thai, Caesar Salad, Chocolate Cake" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Dietary Restriction Type</label>
              <select name="restrictionType" value={form.restrictionType} onChange={handleChange} required className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all">
                <option value="">Select restriction</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Gluten-Free">Gluten-Free</option>
                <option value="Dairy-Free">Dairy-Free</option>
                <option value="Nut-Free">Nut-Free</option>
                <option value="Keto">Keto</option>
                <option value="Paleo">Paleo</option>
                <option value="Low-Sodium">Low-Sodium</option>
                <option value="Low-FODMAP">Low-FODMAP</option>
                <option value="Halal">Halal</option>
                <option value="Kosher">Kosher</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Specific Allergens to Avoid</label>
              <input name="allergens" value={form.allergens} onChange={handleChange} placeholder="e.g. peanuts, shellfish, soy" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Cuisine Adaptation Preference</label>
              <select name="cuisinePreference" value={form.cuisinePreference} onChange={handleChange} className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all">
                <option value="">No preference</option>
                <option value="Italian">Italian</option>
                <option value="Asian">Asian</option>
                <option value="Mexican">Mexican</option>
                <option value="Mediterranean">Mediterranean</option>
                <option value="American">American</option>
                <option value="Indian">Indian</option>
                <option value="Middle Eastern">Middle Eastern</option>
                <option value="Keep Original">Keep Original Cuisine</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Nutritional Goals</label>
              <select name="nutritionalGoals" value={form.nutritionalGoals} onChange={handleChange} className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all">
                <option value="">Select goal</option>
                <option value="High Protein">High Protein</option>
                <option value="Low Carb">Low Carb</option>
                <option value="Low Fat">Low Fat</option>
                <option value="High Fiber">High Fiber</option>
                <option value="Low Calorie">Low Calorie</option>
                <option value="Low Sugar">Low Sugar</option>
                <option value="Balanced">Balanced Macros</option>
                <option value="No Specific Goal">No Specific Goal</option>
              </select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-300">Substitution Preferences</label>
              <input name="substitutionPreferences" value={form.substitutionPreferences} onChange={handleChange} placeholder="e.g. prefer plant-based alternatives, avoid artificial ingredients" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-300">Taste Preference Adjustment</label>
              <textarea name="tasteAdjustment" value={form.tasteAdjustment} onChange={handleChange} rows={2} placeholder="e.g. prefer spicier, less salty, more savory, sweeter" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-sm" />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-500/50 text-white font-semibold py-4 rounded-xl transition-all duration-200 text-lg shadow-lg shadow-orange-500/20">
            {loading ? "Adapting Recipe..." : "Adapt Recipe"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-orange-400 mb-4">Adapted Recipe</h2>
            <div className="prose prose-invert prose-orange max-w-none text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
          </div>
        )}
      </div>
    </main>
  );
}
