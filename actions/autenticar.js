
'use server'
 
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
 
// Instância do Prisma para acessar o banco
var prisma = new PrismaClient()
 
export async function autenticar(email, senha) {
 
    // Busca o usuário pelo email no banco de dados
    var usuario = await prisma.usuario.findUnique({
        where: { email: email }
    })
 
    // Se não encontrou, retorna erro
    if (!usuario) {
        console.log("Email não localizado")
        return { ok: false, mensagem: 'E-mail não cadastrado' }
    }
 
    // Compara a senha digitada com o hash salvo no banco
    // bcrypt.compare retorna true se bater, false se não bater
    var senhaCorreta = await bcrypt.compare(senha, usuario.senha)
 
    if (!senhaCorreta) {
        console.log("Senha errada");
        return { ok: false, mensagem: 'Senha incorreta' }
    }
 
    // Login correto! Retorna o email para gerar o token
    return { ok: true, email: usuario.email }
}
 