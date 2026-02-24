import Anthropic from "@anthropic-ai/sdk";

if (!process.env.ANTHROPIC_API_KEY) {
  throw new Error("ANTHROPIC_API_KEY is not set");
}

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function generateAIContent(
  prompt: string,
  systemPrompt?: string
): Promise<string> {
  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type === "text") {
      return content.text;
    }

    throw new Error("Unexpected response type from AI");
  } catch (error) {
    console.error("AI generation error:", error);
    throw error;
  }
}

// AI Feature: Weekly Digest Generation
export async function generateWeeklyDigest(data: {
  goals: Array<{ title: string; progress: number; status: string }>;
  tasks: Array<{ title: string; status: string; dueDate: string }>;
  userName: string;
}): Promise<string> {
  const systemPrompt = `You are an AI assistant for TeamPulse, a goal tracking platform. 
Generate a concise, motivating weekly digest that summarizes progress, highlights risks, and provides actionable recommendations.
Keep the tone professional but encouraging.`;

  const prompt = `Generate a weekly digest for ${data.userName}.

Goals (${data.goals.length}):
${data.goals.map((g) => `- ${g.title}: ${g.progress}% complete (${g.status})`).join("\n")}

Tasks this week (${data.tasks.length}):
${data.tasks.map((t) => `- ${t.title} (${t.status}) - Due: ${t.dueDate}`).join("\n")}

Please provide:
1. A brief summary of the week
2. Goals at risk (if any)
3. Top 3 priorities for next week
4. One motivational insight`;

  return generateAIContent(prompt, systemPrompt);
}

// AI Feature: Goal Suggestions
export async function suggestKeyResults(goalTitle: string, goalDescription?: string): Promise<
  Array<{
    title: string;
    targetValue: number;
    unit: string;
  }>
> {
  const systemPrompt = `You are an AI assistant for TeamPulse. Generate 3-5 specific, measurable Key Results for OKRs.
Each Key Result should be SMART (Specific, Measurable, Achievable, Relevant, Time-bound).
Return only a JSON array of objects with: title, targetValue (number), and unit (string).`;

  const prompt = `Goal: ${goalTitle}
${goalDescription ? `Description: ${goalDescription}` : ""}

Generate 3-5 Key Results in JSON format.`;

  const response = await generateAIContent(prompt, systemPrompt);

  try {
    return JSON.parse(response);
  } catch {
    // Fallback if parsing fails
    return [];
  }
}

// AI Feature: Risk Prediction
export async function predictGoalRisk(
  goalTitle: string,
  currentProgress: number,
  daysRemaining: number,
  tasks: Array<{ status: string; dueDate?: string }>
): Promise<{
  severity: "warning" | "at_risk" | "critical";
  reason: string;
  recommendations: string[];
}> {
  const systemPrompt = `You are an AI assistant for TeamPulse. Analyze goal progress and predict risk level.
Return JSON with: severity ("warning" | "at_risk" | "critical"), reason (string), and recommendations (array of strings).`;

  const prompt = `Goal: ${goalTitle}
Current Progress: ${currentProgress}%
Days Remaining: ${daysRemaining}
Tasks: ${tasks.length} total, ${tasks.filter((t) => t.status === "DONE").length} completed

Analyze the risk level and provide recommendations.`;

  const response = await generateAIContent(prompt, systemPrompt);

  try {
    return JSON.parse(response);
  } catch {
    return {
      severity: "warning",
      reason: "Unable to assess risk at this time",
      recommendations: ["Continue monitoring progress"],
    };
  }
}

// AI Feature: Task Prioritization
export async function prioritizeTasks(
  tasks: Array<{
    id: string;
    title: string;
    priority: string;
    dueDate?: string;
    estimatedHours?: number;
  }>
): Promise<Array<{ taskId: string; suggestedOrder: number; reason: string }>> {
  const systemPrompt = `You are an AI assistant for TeamPulse. Analyze tasks and suggest a priority order.
Consider: deadlines, existing priority, estimated effort, and dependencies.
Return JSON array with: taskId, suggestedOrder (1-based), and reason (brief explanation).`;

  const prompt = `Prioritize these ${tasks.length} tasks:
${tasks
  .map(
    (t, i) =>
      `${i + 1}. ${t.title} (Priority: ${t.priority}, Due: ${t.dueDate || "none"}, Est: ${t.estimatedHours || 0}h)`
  )
  .join("\n")}

Suggest optimal order.`;

  const response = await generateAIContent(prompt, systemPrompt);

  try {
    return JSON.parse(response);
  } catch {
    return tasks.map((t, i) => ({
      taskId: t.id,
      suggestedOrder: i + 1,
      reason: "Default order",
    }));
  }
}

// AI Feature: Check-in Summary
export async function generateCheckInSummary(checkInText: string): Promise<string> {
  const systemPrompt = `You are an AI assistant for TeamPulse. Summarize check-in notes into a structured format:
- What was accomplished
- What is blocked
- What is planned next
Keep it concise and professional.`;

  return generateAIContent(checkInText, systemPrompt);
}
