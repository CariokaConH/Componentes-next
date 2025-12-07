import { imagenes } from "../app/data";

export default function KPI() {
  const total = imagenes.length;
  const webp = imagenes.filter(i => i.src.endsWith(".webp")).length;
  const avif = imagenes.filter(i => i.src.endsWith(".avif")).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
      <div className="p-4 bg-blue-500 text-white rounded-lg shadow">
        <p className="text-sm">Imágenes totales</p>
        <p className="text-2xl font-bold">{total}</p>
      </div>
      <div className="p-4 bg-green-500 text-white rounded-lg shadow">
        <p className="text-sm">Imágenes .webp</p>
        <p className="text-2xl font-bold">{webp}</p>
      </div>
      <div className="p-4 bg-purple-500 text-white rounded-lg shadow">
        <p className="text-sm">Imágenes .avif</p>
        <p className="text-2xl font-bold">{avif}</p>
      </div>
    </div>
  );
}
