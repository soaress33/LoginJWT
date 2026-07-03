'use server'
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
export async function logout() {
    // Acessamos o gerenciador de cookies do Next.js
    var gerenciadorCookies = await cookies();
    // Deletamos o cookie chamado 'token'
    gerenciadorCookies.delete('token');
    // Redirecionamos o usuário para o login
    console.log("TOKEN Removido");
 
    redirect('/');
 
 
}