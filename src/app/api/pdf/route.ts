import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  // Recebe arquivo PDF para análise externa (completude futura via ingestão de texto + IA)
  // Exemplo de payload esperado: form-data com chave "pdf".

  return NextResponse.json({ message: "PDF recebido (placeholder)", status: "ok" });
}
