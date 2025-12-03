import React from 'react';

export default function Clientes(){
  return (
    <div className="container mx-auto mt-20 px-6">
      <h2 className="text-4xl font-semibold text-gray-800 mb-6">Clientes</h2>
      <p className="text-gray-600">Listado de clientes registrados.</p>
      <div className="mt-6 bg-white rounded-lg shadow p-6">
        <p className="text-gray-500">Ejemplo: ningún cliente aún.</p>
      </div>
    </div>
  );
}
