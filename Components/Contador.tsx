"use client";
import { useState } from "react";

export default function Contador() {
  const [valor, setValor] = useState(0);
  return (
    <div className="bg-white p-5 rounded-lg shadow-md text-center w-64">
      <h2 className="text-xl font-semibold mb-2 text-black">Contador</h2>
      <p className="text-3xl font-bold mb-4 text-black">{valor}</p>
      <div className="flex justify-center gap-2">
        <button onClick={() => setValor(valor + 1)} className="px-3 py-2 bg-blue-600 text-white rounded">+1</button>
        <button onClick={() => setValor(0)} className="px-3 py-2 bg-gray-600 text-white rounded">Reset</button>
      </div>
    </div>
  );
}
