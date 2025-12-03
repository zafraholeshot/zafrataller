import React from "react";
import logo from "./assets/logo.png";
import { Routes, Route, useNavigate } from "react-router-dom";
import Entradas from "./pages/Entradas";
import Clientes from "./pages/Clientes";

export default function App() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start pt-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/src/assets/marcaagua.png')] bg-center bg-cover opacity-10 -z-10"></div>

      <div className="w-full flex justify-between px-10 text-gray-700 font-medium">
        <div className="flex items-center gap-2 text-lg">
          <span className="text-3xl">👤</span> Bienvenid@ (USUARIO)
        </div>
        <button className="hover:text-black transition">Cerrar Sesión</button>
      </div>

      <img src={logo} alt="Logo Zafra" className="w-56 mt-4" />

      <h1 className="text-5xl font-extrabold mt-2 tracking-wide">TALLER</h1>

      <Routes>
        <Route
          path="/"
          element={
            <div className="flex gap-20 mt-20">
              <button
                onClick={() => navigate("/entradas")}
                className="flex items-center gap-6 bg-white px-10 py-6 rounded-2xl shadow-xl hover:scale-105 transition"
              >
                <span className="text-4xl text-pink-500">🛵</span>
                <span className="text-xl tracking-widest text-gray-600">ENTRADAS</span>
              </button>

              <button
                onClick={() => navigate("/clientes")}
                className="flex items-center gap-6 bg-white px-10 py-6 rounded-2xl shadow-xl hover:scale-105 transition"
              >
                <span className="text-4xl text-pink-500">🛵</span>
                <span className="text-xl tracking-widest text-gray-600">CLIENTES</span>
              </button>
            </div>
          }
        />

        <Route path="/entradas" element={<Entradas />} />
        <Route path="/clientes" element={<Clientes />} />
      </Routes>
    </div>
  );
}
