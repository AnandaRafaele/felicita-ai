"use client";

import { useState } from "react";
import { Copy, RefreshCw, Send, Sparkles } from "lucide-react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  // Estado do formulário
  const [formData, setFormData] = useState({
    nome: "",
    quem: "Amigo",
    estilo: "Divertido",
    extras: "",
  });

  // Categorias Prontas (Atalhos Rápidos)
  const quickCategories = [
    {
      label: "😅 Atrasado",
      quem: "Amigo",
      estilo: "Desculpas engraçadas",
      extras: "Esqueci a data mas gosto de você",
    },
    {
      label: "💼 Chefe/LinkedIn",
      quem: "Chefe",
      estilo: "Profissional e Formal",
      extras: "Desejar sucesso na carreira",
    },
    {
      label: "💔 Ex (Respeitoso)",
      quem: "Ex-namorado(a)",
      estilo: "Nostálgico e Respeitoso",
      extras: "Lembranças boas, sem recaída",
    },
    {
      label: "😍 O 'Crush'",
      quem: "Crush",
      estilo: "Paquerador mas sutil",
      extras: "Dê uma indireta que quero ver a pessoa",
    },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    setResult(""); // Limpa anterior

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      alert("Ocorreu um erro. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert("Copiado!");
  };

  const sendToWhatsApp = () => {
    // encodeURIComponent garante que emojis e quebras de linha (\n)
    // sejam convertidos para o formato de URL correto
    const encodedText = encodeURIComponent(result);

    // Usar api.whatsapp.com costuma ser mais compatível que wa.me para desktop + mobile
    const url = `https://api.whatsapp.com/send?text=${encodedText}`;

    window.open(url, "_blank");
  };

  // Função para carregar categoria pronta
  const loadCategory = (cat: any) => {
    setFormData({
      nome: formData.nome, // Mantém o nome se já tiver digitado
      quem: cat.quem,
      estilo: cat.estilo,
      extras: cat.extras,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Cabeçalho */}
        <div className="bg-slate-900 p-6 text-center text-white">
          <h1 className="text-3xl font-bold flex justify-center items-center gap-2">
            <Sparkles className="text-yellow-400" /> Felicita.ai
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Gere a mensagem perfeita em segundos.
          </p>
        </div>

        <div className="p-6 space-y-4">
          {/* Categorias Rápidas */}
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase mb-2">
              Atalhos Rápidos
            </p>
            <div className="grid grid-cols-2 gap-2">
              {quickCategories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => loadCategory(cat)}
                  className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-lg transition text-left border border-slate-200"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Inputs */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Nome do Aniversariante
              </label>
              <input
                type="text"
                value={formData.nome}
                onChange={(e) =>
                  setFormData({ ...formData, nome: e.target.value })
                }
                placeholder="Ex: João, Mãe, Amor..."
                className="w-full mt-1 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none text-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Quem é?
                </label>
                <select
                  value={formData.quem}
                  onChange={(e) =>
                    setFormData({ ...formData, quem: e.target.value })
                  }
                  className="w-full mt-1 p-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-slate-900"
                >
                  <option>Amigo</option>
                  <option>Mãe/Pai</option>
                  <option>Namorado(a)</option>
                  <option>Chefe</option>
                  <option>Cliente</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Estilo
                </label>
                <select
                  value={formData.estilo}
                  onChange={(e) =>
                    setFormData({ ...formData, estilo: e.target.value })
                  }
                  className="w-full mt-1 p-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-slate-900"
                >
                  <option>Divertido</option>
                  <option>Emocionante</option>
                  <option>Curto e Grosso</option>
                  <option>Bíblico</option>
                  <option>Formal</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Algum detalhe extra? (Opcional)
              </label>
              <input
                type="text"
                value={formData.extras}
                onChange={(e) =>
                  setFormData({ ...formData, extras: e.target.value })
                }
                placeholder="Ex: Ama gatos, vai ser pai, gosta de cerveja..."
                className="w-full mt-1 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none text-slate-900"
              />
            </div>
          </div>

          {/* Botão de Ação */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 rounded-xl shadow-lg hover:opacity-90 transition transform hover:scale-[1.02] flex justify-center items-center gap-2 disabled:opacity-50"
          >
            {loading ? <RefreshCw className="animate-spin" /> : <Sparkles />}
            {loading ? "Criando mágica..." : "Gerar Mensagem"}
          </button>

          {/* Resultado */}
          {result && (
            <div className="mt-6 animate-fade-in-up">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Sua Mensagem:
              </label>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-800 italic relative">
                "{result}"
              </div>

              <div className="grid grid-cols-2 gap-3 mt-3">
                <button
                  onClick={copyToClipboard}
                  className="flex items-center justify-center gap-2 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition"
                >
                  <Copy size={18} /> Copiar
                </button>
                <button
                  onClick={sendToWhatsApp}
                  className="flex items-center justify-center gap-2 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition"
                >
                  <Send size={18} /> WhatsApp
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
