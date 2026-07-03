'use server';

 

import { jwtVerify } from 'jose';

import { cookies } from 'next/headers';

 

// Chave utilizada para verificar a assinatura do token.

// Deve ser a mesma usada para gerar o JWT.

const CHAVE_SECRETA = new TextEncoder().encode(

    process.env.JWT_SECRET || 'chave-super-secreta-123'

);

 

// Verifica se existe um token válido.

export async function verificarToken() {

 

    // Obtém o gerenciador de cookies.

    const gerenciadorCookies = await cookies();

 

    // Procura o cookie chamado "token".

    const cookieToken = gerenciadorCookies.get('token');

 

 

    // Se o cookie não existir, o usuário não está autenticado.

    if (!cookieToken) {

        console.log("Token não localizado....");

        return null;

    }

 

    try {

 

        // Verifica a assinatura e a validade do token.

        const resultado = await jwtVerify(

            cookieToken.value,

            CHAVE_SECRETA

        );

 

        // Retorna os dados armazenados no token.

        return resultado.payload;

 

    } catch (erro) {

 

        // Token inválido ou expirado.

        return null;

    }

}


