import { NextResponse } from 'next/server';
 
export async function POST(request) {
 
    // Lê os dados enviados na requisição.
    const corpo = await request.json();
 
    // Obtém o token enviado pelo cliente.
    const token = corpo.token;
 
    // Cria a resposta da API.
    const resposta = NextResponse.json({
        ok: true
    });
 
    // Salva o token em um cookie HttpOnly.
    resposta.cookies.set('token', token, {
        httpOnly: true,                         // JavaScript não consegue acessar o cookie.
        secure: process.env.NODE_ENV === 'production', // HTTPS em produção.
        sameSite: 'lax',                        // Proteção contra ataques CSRF.
        maxAge: 60 * 60 * 24,                   // Expira em 1 dia.
        path: '/'                               // Cookie disponível em todo o site.
    });
 
    // Retorna a resposta para o cliente.
    return resposta;
}
 