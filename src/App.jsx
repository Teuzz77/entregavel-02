import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'
import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/Input'
import Alert from './components/Alert'

const tecnologias = ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind']

function App() {
  return (
    <>
      <Header />
      <Card titulo="Olá!" texto="Este card agora usa classes do Tailwind." />

      <div className="m-4 space-y-6">
        <div className="space-x-2">
          <Button variant="primary">Salvar</Button>
          <Button variant="danger">Excluir</Button>
        </div>

        <div className="space-x-2">
          <Badge>Novo</Badge>
          <Badge>React</Badge>
        </div>

        <Input placeholder="Digite seu nome" />

        <div className="space-y-2">
          <Alert variant="success">Salvo com sucesso!</Alert>
          <Alert variant="error">Deu erro ao salvar.</Alert>
          <Alert variant="warning">Atenção: confira os dados.</Alert>
        </div>
      </div>

      <Lista itens={tecnologias} />
      <Footer />
    </>
  )
}

export default App
