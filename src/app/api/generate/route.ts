import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { recipeName, restrictionType, allergens, cuisinePreference, substitutionPreferences, nutritionalGoals, tasteAdjustment } = await req.json();

    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert culinary nutritionist and recipe developer specializing in dietary adaptations. Generate: adapted recipe with ingredient substitutions, allergen warnings, nutritional comparison (original vs adapted), cooking adjustments, similar dishes to explore, and shopping list for adapted ingredients. Format with markdown headers and clear sections.`,
        },
        {
          role: "user",
          content: `Adapt a recipe for dietary restrictions:
- Original Recipe/Dish: ${recipeName}
- Dietary Restriction Type: ${restrictionType}
- Specific Allergens to Avoid: ${allergens}
- Cuisine Adaptation Preference: ${cuisinePreference}
- Substitution Preferences: ${substitutionPreferences}
- Nutritional Goals: ${nutritionalGoals}
- Taste Preference Adjustment: ${tasteAdjustment}

Please provide: adapted recipe with substitutions, allergen warnings, nutritional comparison table, cooking adjustments, similar dishes, and shopping list.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    return NextResponse.json({ result: response.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
