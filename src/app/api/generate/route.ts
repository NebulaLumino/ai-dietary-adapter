import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { recipe, restrictions } = body;

    if (!recipe) {
      return NextResponse.json({ error: "Recipe is required" }, { status: 400 });
    }

    const { OpenAI } = await import("openai");
    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `You are an expert culinary nutritionist and recipe developer. Adapt the following recipe for specific dietary restrictions:

**Original Recipe:** ${recipe}
**Dietary Restrictions to Apply:** ${restrictions || "Specify dietary needs"}

Please provide the adapted recipe including:
1. List of all original ingredients with substitutions noted
2. Adapted ingredient list with new quantities
3. Adapted step-by-step instructions
4. Notes on how the substitutions affect flavor, texture, or cooking method
5. Nutritional comparison (original vs. adapted, per serving)
6. Warnings about any cross-contamination risks
7. Storage and reheating tips

Be specific and practical. Ensure the adapted recipe is delicious, not just "acceptable."`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert culinary nutritionist and recipe developer with deep knowledge of dietary substitutions, food science, and nutrition." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const result = completion.choices[0]?.message?.content || "No adapted recipe generated.";

    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    const message = error instanceof Error ? error.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
