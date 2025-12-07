import Image from "next/image";

interface TarjetaProps {
  titulo: string;
  descripcion?: string;
  imagen: string;
}
export default function Tarjeta({ titulo, descripcion = "", imagen }: TarjetaProps) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition-transform">
      <Image src={imagen} alt={titulo} width={400} height={300} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-black">{titulo}</h3>
        <p className="text-black text-sm mt-1">{descripcion}</p>
      </div>
    </div>
  );
}
