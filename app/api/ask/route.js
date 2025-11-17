export async function POST(req) {
    const { question } = await req.json();
  
    // Simple Jesus-teaching example logic
    let answer = "";
  
    if (question.toLowerCase().includes("worry") || question.toLowerCase().includes("anxiety")) {
      answer = `Jesus teaches: "Do not worry about tomorrow" (Matthew 6:34).
      
  Meaning: Focus on today. You are not alone in what you're facing, and peace comes from trusting that tomorrow will be cared for.`;
    } 
    else if (question.toLowerCase().includes("forgive")) {
      answer = `Jesus teaches: "Forgive seventy times seven times" (Matthew 18:22).
      
  Meaning: Forgiveness is not about the other person, but about freeing your own heart from burden.`;
    } 
    else {
      answer = `Jesus teaches: "Ask, and you shall receive" (Matthew 7:7).
  
  Meaning: Your question matters. Keep seeking truth and clarity — guidance always comes to those who genuinely seek it.`;
    }
  
    return new Response(JSON.stringify({ answer }), { status: 200 });
  }
  