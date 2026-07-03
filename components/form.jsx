'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { autenticar } from "@/actions/autenticar";
import { gerarToken } from "@/actions/gerarToken";


export default function Form() {

 const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const router = useRouter();

  async function handleLogin() {

    const resultado = await autenticar(email, senha);

    if (!resultado.ok) {
      setErro(resultado.mensagem);
      return;
    }

    setErro('');

    const token = await gerarToken(resultado.email);

    await fetch('/api/salvarToken', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ token })
    });

    router.push('/home');
  }



    return(
        <div
         className="
         bg-cyan-950
          px-10
          py-10  
          gap-3
          flex
          items-center
          flex-col
         rounded    
         ">
            <Image

            width={200}
            height={200}
            src={"/senac.png"}
            alt={"senac"}
            />


         
        <div className="flex-col flex gap-4 ">
            <h1 className="text-3xl">Login</h1>
           
            <div className="">
                <h1>E-mail</h1>
                <input 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Digite seu email"
                className="border-2 bg-white text-black  w-[320px] px-3 py-3 rounded">
                </input>
            </div>


             <div className="">
                <h1>Senha</h1>
                <input 
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                type="password"
                placeholder="Digite sua senha"
                className="border-2 bg-white text-black  w-[320px] px-3 py-3 rounded">
                </input>
            </div>
        </div>
        <div className="flex-col flex py-2 gap-4">
        <button
       onClick={handleLogin}
        className="bg-blue-600 hover:bg-blue-700  py-2 px-17">
            Entrar
        </button>

      <a href="/usuario">  
        <button
        
        className="bg-red-600 hover:bg-red-700 py-2 px-27">
             Novo Cadastro
        </button>
        </a>
        </div>

      


        </div>
    )
}