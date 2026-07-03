'use client';


import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { cadastrar } from '@/actions/cadastrar'


export default function Form() {

     const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirma, setConfirma] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const router = useRouter()

  async function handleCadastro() {

    setErro('') // Limpa o erro antes de validar

    if (!nome || !email || !senha || !confirma) {
      setErro('Preencha todos os campos')
      return
    }

    if (senha !== confirma) {
      setErro('As senhas não coincidem')
      return
    }

    if (senha.length < 6) {
      setErro('A senha precisa ter pelo menos 6 caracteres')
      return
    }

    setCarregando(true)

    const resultado = await cadastrar(nome, email, senha)

    setCarregando(false)

    if (!resultado.ok) {
      setErro(resultado.mensagem)
      return
    }

    router.push('/')
  }


    return(
        <div
         className="
         bg-cyan-950
          px-10
          py-10  
          gap-4
          flex
          flex-col
         rounded    
         ">
         <div className="">
            <h1 className="text-3xl">Criar Conta</h1>
            <p>Preencha os dados abaixo para se cadastrar</p>
         </div>
        <div className="flex-col flex gap-3 ">
           
            <div className="">
                <h1>Nome Completo</h1>
                <input 
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder=""
                className="border-2 bg-white text-black  w-[320px] px-3 py-3 rounded   ">
                </input>
            </div>


             <div className="">
                <h1>E-mail</h1>
                <input 
                     value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="E-mail"
                className="border-2 bg-white text-black  w-[320px] px-3 py-3 rounded">
                </input>
            </div>

            <div className="">
                <h1>Senha</h1>
                <input 
                     value={senha}
                onChange={(e) => setSenha(e.target.value)}
                 type="password"   
                className="border-2 bg-white text-black  w-[320px] px-3 py-3 rounded">
                </input>
            </div>

                 <div className="">
                <h1>Confirma senha</h1>
                <input 
                 value={confirma}
                onChange={(e) => setConfirma(e.target.value)}
                type="password"   
                className="border-2 bg-white text-black  w-[320px] px-3 py-3 rounded">
                </input>
            </div>



        </div>
        <div className="flex-col items-center flex py-2 gap-4">
        <button
        onClick={handleCadastro}
        disabled={carregando}
        className="bg-orange-400 hover:bg-orange-500 px-30  py-2 rounded">
            Criar Conta
        </button>

        <p>Já tem uma conta? 
           <a href="/"> 
                <strong className="text-blue-700 p-2">Entrar</strong>
            </a>
        </p>

    
        </div>

      


        </div>
    )
}