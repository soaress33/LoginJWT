'use server';
 
import { SignJWT } from 'jose';
 
// A chave secreta que assina o token.
// NUNCA coloque ela diretamente no código em produção!
// Utilize uma variável de ambiente (.env)
const CHAVE_SECRETA = new TextEncoder().encode(
    process.env.JWT_SECRET || 'chave-super-secreta-123'
);
 
// Gera um token JWT para o usuário.
export async function gerarToken(email) {
 
    // Calcula o horário atual em segundos.
    const agora = Math.floor(Date.now() / 1000);
 
    // Tempo de duração do token: 1 dia.
    const umDiaEmSeg = 60 * 60 * 24;
 
    // Define a data de expiração.
    const expiracao = agora + umDiaEmSeg;
    console.log("Expira em:", expiracao);
    // Cria e assina o token.
    const token = await new SignJWT({ email })
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime(expiracao)
        .sign(CHAVE_SECRETA);
 
    // Retorna o token gerado.
    console.log("Token Gerado:", token)
    return token;
}