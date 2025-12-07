import KPI from "@/Components/KPI";
import Contador from "@/Components/Contador";
import { imagenes } from "./data";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 p-10">
      <KPI />
      <div className="mt-10"><Contador /></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
        {imagenes.map(img => (
          <div key={img.id} className="rounded-lg overflow-hidden shadow bg-white">
            <Image src={img.src} alt={img.titulo} width={400} height={300} className="w-full h-auto" />
            <p className="p-3 text-center font-medium text-black">{img.titulo}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
