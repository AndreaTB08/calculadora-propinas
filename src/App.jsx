import { useState } from "react";

export default function App() {
  const [total, setTotal] = useState("");
  const [porcentaje, setPorcentaje] = useState("");
  const [propina, setPropina] = useState(null);

  const calcularPropina = () => {
    if (!total || !porcentaje) return;
    const tip = (parseFloat(total) * parseFloat(porcentaje)) / 100;
    const totalConPropina = parseFloat(total) + tip;
    setPropina({ tip, totalConPropina });
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Fondo animado */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 animate-gradient"></div>

      {/* Efecto de luz difusa */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-purple-500/10 rounded-full blur-3xl"></div>

      {/* Contenedor principal */}
      <div className="relative z-10 backdrop-blur-2xl bg-white/10 shadow-2xl rounded-2xl p-8 w-full max-w-md border border-white/20 transition-all duration-700">
        <h1 className="text-3xl font-extrabold mb-6 text-center bg-gradient-to-r from-blue-200 to-indigo-400 bg-clip-text text-transparent drop-shadow-sm">
          💰 Calculadora de Propinas
        </h1>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-200 mb-1">
            Total de la cuenta (L):
          </label>
          <input
            type="number"
            placeholder="Ej. 850"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            className="w-full px-4 py-2 border border-gray-600 bg-gray-800/60 text-white rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-200 mb-2">
            Seleccione el porcentaje de propina:
          </label>
          <div className="flex justify-between">
            {[10, 15, 20].map((p) => (
              <label key={p} className="flex items-center space-x-2 text-gray-300">
                <input
                  type="radio"
                  name="tip"
                  value={p}
                  checked={porcentaje === p.toString()}
                  onChange={(e) => setPorcentaje(e.target.value)}
                  className="text-blue-400 focus:ring-blue-400"
                />
                <span>{p}%</span>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={calcularPropina}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg shadow-lg transition-all duration-300"
        >
          Calcular
        </button>

        {propina && (
          <div className="mt-6 bg-gray-800/50 p-5 rounded-lg border border-gray-700">
            <p className="text-gray-200">
              <strong>Propina:</strong> L {propina.tip.toFixed(2)}
            </p>
            <p className="text-gray-200 mt-1">
              <strong>Total a pagar:</strong> L {propina.totalConPropina.toFixed(2)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}