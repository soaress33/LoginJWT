'use server'
 
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
 
// Instância do Prisma para acessar o banco
var prisma = new PrismaClient()
 
export async function cadastrar(nome, email, senha) {
 
  // Verifica se já existe um usuário com esse email
  var usuarioExistente = await prisma.usuario.findUnique({
    where: { email: email }
  })
 
  // Se já existe, retorna erro — não cadastra duplicado
  if (usuarioExistente) {
    return { ok: false, mensagem: 'E-mail já cadastrado' }
  }
 
  // Criptografa a senha antes de salvar
  // O número 10 é o "custo" da criptografia (quanto maior, mais seguro e mais lento)
  var senhaCriptografada = await bcrypt.hash(senha, 10)
 
  // Salva o novo usuário no banco
  var novoUsuario = await prisma.usuario.create({
    data: {
      nome:  nome,
      email: email,
      senha: senhaCriptografada, // nunca salva a senha pura!
    }
  })
 
  // Retorna sucesso com o id do usuário criado
  return { ok: true, id: novoUsuario.id }
}