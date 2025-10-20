"use client";

import { useState } from "react";

export default function Treinos() {
  const [selectedDay, setSelectedDay] = useState("segunda");

  const treinos = {
    segunda: {
      titulo: "Segunda / Quinta – Membros Inferiores",
      descanso: "Descansar 1:30 a 2:00 entre as séries",
      exercicios: [
        "Agachamento smith – 3x10-12",
        "Leg Press 45° – 3x12",
        "Cadeira flexora – 3x12",
        "Cadeira extensora – 3x12",
        "Stiff com HBL – 3x12",
        "Cadeira adutora – 3x10",
        "Cadeira abdutora – 3x10",
        "Panturrilha no hack – 3x12",
        "Abdominal supra solo – 3x até a falha (descanso de 1 min)",
      ],
      aerobico: "Esteira de 25 a 30 min a 140 bpm durante todo o tempo",
    },
    terca: {
      titulo: "Terça / Sexta – Membros Superiores",
      descanso: "Descansar de 1:00 a 1:30 entre as séries",
      exercicios: [
        "Supino reto (barra ou halter) - 3x12 + flexão militar - 3x até a falha",
        "Remada máquina pronada – 3x12",
        "Supino inclinado (barra ou halter) - 3x12 + elevação lateral com halter - 3x12",
        "Puxada pulley pronada – 3x12",
        "Crucifixo máquina – 3x12",
        "Crucifixo inverso máquina – 3x12",
        "Tríceps pronado barra reta – 3x10",
        "Rosca direta supinada no cross – 3x10",
        "Tríceps francês com corda – 3x10",
        "Rosca martelo – 3x10",
        "Abdominal infra solo – 3x até a falha (descanso de 1 min)",
      ],
      aerobico: "Esteira de 25 a 30 min a 140 bpm durante todo o tempo",
    },
    quarta: {
      titulo: "Quarta-Feira – Descanso Ativo",
      descanso: "Executar cada exercício por 30s e descansar 20s",
      exercicios: [
        "Abdominal crunch – 30s / descansa 20s",
        "Abdominal infra solo – 30s / descansa 20s",
        "Abdominal remador solo – 30s / descansa 20s",
        "Prancha isométrica – 30s / descansa 20s",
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

      <div className="flex justify-center gap-4 mb-6 flex-wrap">
        {Object.keys(treinos).map((dia) => (
          <button
            key={dia}
            onClick={() => setSelectedDay(dia)}
            className={`px-4 py-2 rounded-lg transition-all font-semibold ${
              selectedDay === dia
                ? "bg-emerald-500 text-white"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {treinos[dia as keyof typeof treinos].titulo.split("–")[0].trim()}
          </button>
        ))}
      </div>

      <div className="max-w-2xl mx-auto bg-gray-800 rounded-2xl shadow-lg p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-emerald-400">
          {treino.titulo}
        </h2>
        <p className="text-sm text-gray-400">{treino.descanso}</p>

        <ul className="list-disc list-inside space-y-2 mt-4">
          {treino.exercicios.map((ex, i) => (
            <li key={i}>{ex}</li>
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
