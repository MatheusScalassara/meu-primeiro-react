import Button from "./assets/components/Button/Button"
import Card from "./assets/components/Card/Card"
import "./App.css"

function App() {
  let nome = "Matheus"
  let email = "matheus@email.com"
  let alunos = ["Matheus", "Maria", "João", "Ana"]
  let contatos = [
    { nome: "Matheus", idade: 25 },
    { nome: "Maria", idade: 30 },
    { nome: "João", idade: 20 },
    { nome: "Ana", idade: 28 }
  ]
  return(
    <div>
    <h1 style={{ backgroundColor: "lightblue", padding: "20px", color: "beige", fontWeight: "bold" }}>Meu Primeiro Programa em React</h1>
    <h2>Hello World!</h2>
    <p>Usuário Logado: {nome} - E-mail: {email}</p>

    <h3>Lista de Alunos</h3>
    <p>{alunos.map((aluno) => <li>{aluno}</li>)}</p>

    <h3>Contatos</h3>
      <div>
        {contatos.map((contato) => (
          <div>
            <p>nome: {contato.nome} - {contato.idade}</p>
          </div>
        ))}
      </div>
      <Button titulo="Entrar" mensagem="Bem-vindo!" />
      <Button titulo="Sair" mensagem="Até mais!" />
      <Button titulo="Limpar" mensagem="Dados limpos!" />
      <div className="cards">
        <Card titulo="Card 1" descricao="Descrição do Card 1" />
        <Card titulo="Card 2" descricao="Descrição do Card 2" />
        <Card titulo="Card 3" descricao="Descrição do Card 3" />
      </div>

   </div>
  )
}

export default App