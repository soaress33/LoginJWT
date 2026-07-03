import bcrypt from "bcryptjs";

async function cadastrar(nome, email, senha){
    const senhaCriptografada = await bcrypt.hash(senha, 10);
    return senhaCriptografada;
}

let senha = await cadastrar("Mazola", "mazola@gmail.com", "123");
console.log(senha);