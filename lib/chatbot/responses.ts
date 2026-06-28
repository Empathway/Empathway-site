export type ResponseCategory =
  | 'greeting'
  | 'validation'
  | 'grounding'
  | 'curiosity'
  | 'redirect'
  | 'crisis'
  | 'hope'
  | 'unknown'

export const RESPONSES: Record<ResponseCategory, string[]> = {
  greeting: [
    "Hey. I'm really glad you're here. What's on your mind?",
    "Hi. This is a safe space — no rush, no judgement. What would you like to talk about?",
    "Welcome. You don't need to have it all figured out to start. What's coming up for you?",
  ],
  validation: [
    "That sounds really hard. What you're feeling makes complete sense.",
    "Thank you for sharing that. It takes courage. I hear you.",
    "You don't have to justify how you feel. It's real, and it matters.",
    "That's a lot to carry. I'm glad you said it out loud.",
  ],
  grounding: [
    "Let's slow things down a little. Take a breath with me — in for 4, hold for 4, out for 4. How does that feel?",
    "When things feel too big, it helps to come back to the body. Can you feel your feet on the floor right now?",
    "You're safe right now, in this moment. What are 3 things you can see around you?",
    "Would you like to try a quick breathing exercise? It can help when thoughts feel overwhelming.",
  ],
  curiosity: [
    "Tell me more about that — what does it feel like in your body when that happens?",
    "When did you first start noticing this feeling?",
    "Is there something specific that triggered this today, or has it been building for a while?",
    "What would it look like if this feeling had a colour or a texture?",
  ],
  redirect: [
    "That's a really meaningful thing to bring up. Would talking to one of our facilitators in a session help with this?",
    "I want to make sure you get the right support. Our Sessions page has some options that might really help.",
    "That's worth exploring more deeply. Our Workshops cover topics like this — would you like to know more?",
  ],
  crisis: [
    "I hear you, and I'm taking what you said seriously. Please know you're not alone in this moment.\n\n**If you're in immediate danger, please reach out:**\n\n🆘 **iCall (India):** 9152987821\n🆘 **Vandrevala Foundation:** 1860-2662-345\n🆘 **International Association for Suicide Prevention:** https://www.iasp.info/resources/Crisis_Centres/\n\nI'll stay here with you. Can you tell me more about what's happening?",
  ],
  hope: [
    "I can hear that you're going through something real. And yet — you reached out. That matters more than you know.",
    "The fact that you're here, talking, is already a form of courage.",
    "Healing isn't linear. Some days are harder. But you're still here, and that means something.",
  ],
  unknown: [
    "I'm listening. Whatever you want to share, I'm here.",
    "Take your time. There's no right or wrong way to talk here.",
    "Say as much or as little as you want. I'm not going anywhere.",
  ],
}

export function pickResponse(category: ResponseCategory): string {
  const options = RESPONSES[category]
  return options[Math.floor(Math.random() * options.length)]
}
