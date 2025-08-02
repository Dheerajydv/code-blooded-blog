import { google } from "@ai-sdk/google";
import { generateText } from "ai"

export async function GET() {
    return Response.json({ success: true, data: "THANK YOU" }, { status: 200 });
}

export async function POST(request: Request) {
    const { topic, wordLimit } = await request.json();

    try {
        const { text } = await generateText({
            model: google("gemini-2.0-flash-001"),
            prompt: `Generate A blog post on the topic ${topic} of about ${wordLimit} words with proper formats.
            Thank You`,
        });

        return Response.json({ success: true, geminiResponse: text }, { status: 200 });

    } catch (error) {
        console.error(error);

        return Response.json({ success: false, error }, { status: 500 });
    }
}