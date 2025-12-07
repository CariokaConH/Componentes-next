import KPI from "@/Components/KPI";
import Contador from "@/Components/Contador";
import Tarjeta from "@/Components/Tarjeta";
import { imagenes } from "../data";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-zinc-100 p-10 space-y-10">
      <h1 className="text-3xl font-bold text-center text-black">Dashboard</h1>
      <div className="flex justify-center"><KPI /></div>
      <div className="flex justify-center"><Contador /></div>
      <div>
        <h2 className="text-2xl font-semibold mb-4">Galería</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {imagenes.map(img => <Tarjeta key={img.id} titulo={img.titulo} descripcion="" imagen={img.src} />)}
        </div>
      </div>      
    </div>
  );
}
