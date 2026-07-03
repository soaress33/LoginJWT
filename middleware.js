import { jwtVerify } from 'jose';

import { NextResponse } from 'next/server';

 

// Mesma chave usada para gerar o token.

const CHAVE_SECRETA = new TextEncoder().encode(

    process.env.JWT_SECRET || 'chave-super-secreta-123'

);

 

// Middleware executado antes de acessar as rotas protegidas.

export async function middleware(request) {

 

    // Obtém o cookie chamado "token".

    const cookieToken = request.cookies.get('token');

 

    // Se não existir token, redireciona para a página de login.

    if (!cookieToken) {

        return NextResponse.redirect(new URL('/login', request.url));

    }

 

    try {

 

        // Verifica se o token é válido.

        await jwtVerify(

            cookieToken.value,

            CHAVE_SECRETA

        );

 

        // Token válido. Permite continuar a requisição.

        return NextResponse.next();

 

    } catch (erro) {

 

        // Token inválido ou expirado.

        // Redireciona o usuário para a tela de login.

        return NextResponse.redirect(

            new URL('/login', request.url)

        );

    }

}

 

// Define quais rotas serão protegidas pelo middleware.

export const config = {

    matcher: ['/home/:path*']

};

 


