"use client";

import { useState } from "react";
import { Youtube } from "lucide-react"; // Ícone bonito e leve

export default function Treinos() {
  const [selectedDay, setSelectedDay] = useState("segunda");

  const treinos = {
    segunda: {
      titulo: "Segunda / Quinta – Membros Inferiores",
      descanso: "Descansar 1:30 a 2:00 entre as séries",
      exercicios: [
        {
          nome: "Agachamento smith – 3x10-12",
          video: "https://www.youtube.com/shorts/nQzIKqrMErE",
        },
        {
          nome: "Leg Press 45° – 3x12",
          video: "https://www.youtube.com/shorts/DQ4-HXFlKXI",
        },
        {
          nome: "Cadeira flexora – 3x12",
          video: "https://www.youtube.com/shorts/T46yKiz8laY",
        },
        {
          nome: "Cadeira extensora – 3x12",
          video: "https://www.youtube.com/shorts/PzIfB9MiiX8",
        },
        {
          nome: "Stiff com HBL – 3x12",
          video: "https://www.youtube.com/shorts/GLCVidjp_QI",
        },
        {
          nome: "Cadeira adutora – 3x10",
          video: "https://www.youtube.com/shorts/1aATfJITaIw",
        },
        {
          nome: "Cadeira abdutora – 3x10",
          video: "https://www.youtube.com/shorts/nabhYLtz8Gg",
        },
        {
          nome: "Panturrilha no hack – 3x12",
          video: "https://www.youtube.com/shorts/hoPptbLLStc",
        },
        {
          nome: "Abdominal supra solo – 3x até a falha (descanso de 1 min)",
          video: "https://www.youtube.com/shorts/vRDR_MmFHcI",
        },
      ],
      aerobico: "Esteira de 25 a 30 min a 140 bpm durante todo o tempo",
      circuito: undefined,
    },
    terca: {
      titulo: "Terça / Sexta – Membros Superiores",
      descanso: "Descansar de 1:00 a 1:30 entre as séries",
      exercicios: [
        {
          nome: "Supino reto (barra ou halter) - 3x12 + flexão militar - 3x até a falha",
          video: "https://www.youtube.com/shorts/UHa9U-O09_U",
        },
        {
          nome: "Remada máquina pronada – 3x12",
          video: "https://www.youtube.com/shorts/r4EmE8I74BQ",
        },
        {
          nome: "Supino inclinado (barra ou halter) - 3x12 + elevação lateral (ombro)- 3x12",
          video: "https://www.youtube.com/shorts/XSiWdufUFQ8",
        },
        {
          nome: "Puxada pulley pronada – 3x12",
          video: "https://www.youtube.com/shorts/_2MfZAj98tk",
        },
        {
          nome: "Crucifixo máquina – 3x12",
          video: "https://www.youtube.com/shorts/MENdoLpyj7c",
        },
        {
          nome: "Crucifixo inverso máquina – 3x12",
          video: "https://www.youtube.com/shorts/wUT3hmnzq3c",
        },
        {
          nome: "Tríceps pronado barra reta – 3x10",
          video: "https://www.youtube.com/shorts/M88Bt4MMpkI",
        },
        {
          nome: "Rosca direta supinada no cross – 3x10",
          video: "https://www.youtube.com/shorts/x6JCKfdzPJE",
        },
        {
          nome: "Tríceps francês com corda – 3x10",
          video: "https://www.youtube.com/shorts/dMYGgTbtRIQ",
        },
        {
          nome: "Rosca martelo – 3x10",
          video: "https://www.youtube.com/shorts/0rRpv6o140o",
        },
        {
          nome: "Abdominal infra solo – 3x até a falha (descanso de 1 min)",
          video: "https://www.youtube.com/shorts/In0EzoOAILw",
        },
      ],
      aerobico: "Esteira de 25 a 30 min a 140 bpm durante todo o tempo",
      circuito: undefined,
    },
    quarta: {
      titulo: "Quarta-Feira – Descanso Ativo",
      descanso: "Executar cada exercício por 30s e descansar 20s",
      exercicios: [
        {
          nome: "Abdominal crunch – 30s / descansa 20s",
          video: "https://www.youtube.com/shorts/vRDR_MmFHcI",
        },
        {
          nome: "Abdominal infra solo – 30s / descansa 20s",
          video: "https://www.youtube.com/shorts/In0EzoOAILw",
        },
        {
          nome: "Abdominal remador solo – 30s / descansa 20s",
          video: "https://www.youtube.com/shorts/MM1Ma9WI77Y",
        },
        {
          nome: "Prancha isométrica – 30s / descansa 20s",
          video: "https://www.youtube.com/shorts/uxPlAbWFUDs",
        },
      ],
      circuito:
        "Repetir o circuito 2x. Após a segunda repetição, descansar 2:00–2:30 min e repetir mais uma vez.",
      aerobico:
        "Caminhada rápida na esteira de 40 a 60 min (quase correndo, sem trotar)",
    },
  };

  const treino = treinos[selectedDay as keyof typeof treinos];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        💪 Treino da Semana
      </h1>

      {/* Botões de dias */}
      <div className="flex justify-center gap-4 mb-6 flex-wrap">
        {Object.keys(treinos).map((dia) => (
          <button
            key={dia}
            onClick={() => setSelectedDay(dia)}
            className={`px-4 py-2 rounded-lg transition-all font-semibold cursor-pointer active:shadow-inner ${
              selectedDay === dia
                ? "bg-emerald-500 text-white"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {treinos[dia as keyof typeof treinos].titulo.split("–")[0].trim()}
          </button>
        ))}
      </div>

      {/* Bloco do treino */}
      <div className="max-w-2xl mx-auto bg-gray-800 rounded-2xl shadow-lg p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-emerald-400">
          {treino.titulo}
        </h2>
        <p className="text-sm text-gray-400">{treino.descanso}</p>

        <ul className="list-disc list-inside space-y-3 mt-4">
          {treino.exercicios.map((ex, i) => (
            <li key={i} className="flex items-center justify-between gap-2">
              <span>{ex.nome}</span>
              {ex.video && (
                <a
                  href={ex.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-500 hover:text-red-400"
                  title="Ver vídeo no YouTube"
                >
                  <Youtube size={22} />
                </a>
              )}
            </li>
          ))}
        </ul>

        {treino.circuito && (
          <p className="mt-4 italic text-gray-300">⚡ {treino.circuito}</p>
        )}

        <div className="border-t border-gray-700 pt-4 mt-4">
          <p className="font-medium text-emerald-300">🏃 {treino.aerobico}</p>
        </div>
      </div>
    </div>
  );
}
