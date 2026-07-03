import Image from "next/image";
import FormCadastro from "@/components/formCadastro";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 gap-6 items-center  bg-gray-600 font-sans ">
      <div className="bg-blue-700 w-full font-bold text-2xl p-6">
        <h1>Senac MG</h1>
      </div>

      <div className="bg-white text-9xl py-4 text-black ">
          <h1>Teste driver</h1>
      </div>

    </div>
  );
}
