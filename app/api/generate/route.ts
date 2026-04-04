import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const {
      nome: name,
      quem: relationship,
      estilo: style,
      extras: extraDetails,
    } = await req.json();

    // Engenharia de Prompt Aprimorada
    // Determina instruções específicas baseadas no estilo
    let styleInstructions = "";
    const styleLower = style.toLowerCase();

    if (styleLower.includes("curto") || styleLower.includes("grosso")) {
      styleInstructions = "- MÁXIMO 2 frases. Direto ao ponto, sem enrolação.";
    } else if (
      styleLower.includes("divertido") ||
      styleLower.includes("desculpas") ||
      styleLower.includes("engraçad")
    ) {
      styleInstructions =
        "- 3-4 frases. Use humor leve, memes internos se fizer sentido, brincadeiras.";
    } else if (
      styleLower.includes("emocionante") ||
      styleLower.includes("tocante")
    ) {
      styleInstructions =
        "- 4-5 frases. Seja genuinamente tocante, mencione memórias ou qualidades.";
    } else if (
      styleLower.includes("bíblico") ||
      styleLower.includes("biblico")
    ) {
      styleInstructions =
        "- 3-4 frases. Use referências bíblicas apropriadas, bênçãos.";
    } else if (
      styleLower.includes("formal") ||
      styleLower.includes("profissional")
    ) {
      styleInstructions =
        "- 3-4 frases. Linguagem respeitosa, sem gírias, profissional.";
    } else if (
      styleLower.includes("nostálgico") ||
      styleLower.includes("nostalgico") ||
      styleLower.includes("respeitoso")
    ) {
      styleInstructions =
        "- 3-4 frases. Lembre de momentos bons, seja positivo mas respeitoso.";
    } else if (
      styleLower.includes("paquerador") ||
      styleLower.includes("sutil") ||
      styleLower.includes("crush")
    ) {
      styleInstructions =
        "- 3-4 frases. Dê indiretas leves, seja charmoso sem ser invasivo.";
    } else {
      styleInstructions = "- 3-4 frases. Adapte o tom ao estilo solicitado.";
    }

    const prompt = `Você é um redator criativo especializado em mensagens de aniversário personalizadas para WhatsApp.

CONTEXTO:
- Nome: ${name || "Alguém especial"}
- Relação: ${relationship}
- Estilo: ${style}
${extraDetails ? `- Detalhes extras: ${extraDetails}` : ""}

INSTRUÇÕES ESPECÍFICAS:

1. PERSONALIZAÇÃO OBRIGATÓRIA:
   - SEMPRE use o nome fornecido (${name || "adaptando se não houver"})
   - Adapte o tom baseado na relação:
     * Amigo: descontraído, brincadeiras leves
     * Mãe/Pai: carinhoso, respeitoso, emocional
     * Namorado(a): romântico mas autêntico
     * Chefe/Cliente: profissional, respeitoso, sem intimidade excessiva
     * Ex-namorado(a): respeitoso, sem recaídas, positivo mas distante
     * Crush: sutil, paquerador mas sem exageros

2. ESTILO E TAMANHO:
   ${styleInstructions}

3. EMOJIS:
   - Use 2-4 emojis no total, distribuídos naturalmente
   - Escolha emojis que combinem com o estilo e relação
   - Evite excesso (não mais que 1 emoji por frase em média)

4. QUALIDADE - EVITE:
   - Mensagens genéricas como "Parabéns, que tenha um ótimo dia"
   - Clichês vazios sem personalização
   - Repetir informações óbvias
   - Ser muito formal quando não precisa
   - Ser muito íntimo quando a relação não permite

5. FORMATO WHATSAPP:
   - NÃO coloque aspas na mensagem
   - Use quebras de linha naturais (\\n) se a mensagem tiver mais de 2 frases
   - Seja direto e legível no celular
   - Não use formatação markdown

6. CONTEXTO EXTRA:
   ${
     extraDetails
       ? `- INCORPORE naturalmente: ${extraDetails}`
       : "- Se não houver contexto extra, seja criativo mas apropriado"
   }

IMPORTANTE: A mensagem deve soar AUTÊNTICA e PERSONALIZADA, como se você realmente conhecesse a pessoa. Evite fórmulas prontas.

Escreva APENAS a mensagem, sem explicações, sem aspas, sem prefixos.`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.1-8b-instant",
      temperature: 0.7,
    });

    const message =
      completion.choices[0]?.message?.content || "Erro ao gerar.";

    return NextResponse.json({ result: message });
  } catch (error: unknown) {
    console.error("Erro na API da Groq:", error);
    // Retorna o erro exato para facilitar o debug se acontecer de novo
    const errorMessage =
      error instanceof Error ? error.message : "Erro interno";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
