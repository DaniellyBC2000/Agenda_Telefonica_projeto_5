// React e Redux
import { useState, type FormEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux'

// Redux
import type { RootState, AppDispatch } from './app/store'

import {
  adicionar,
  editar,
  remover,
  type Contato,
  type Categoria
} from './features/contatosSlice'

// Estilos
import { GlobalStyle } from './styles/GlobalStyle'
import { Pagina, Conteudo } from './styles/styles'
import { Cabecalho } from './components/Cabecalho'
import { ListaContatos } from './components/ListaContatos'
import { FormularioContato } from './components/FormularioContato'

const App = () => {
  const dispatch = useDispatch<AppDispatch>()
  const contatos = useSelector((state: RootState) => state.contatos.itens)

  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('Todos')
  const [formularioAberto, setFormularioAberto] = useState(false)
  const [idEditando, setIdEditando] = useState<number | null>(null)

  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [email, setEmail] = useState('')
  const [aniversario, setAniversario] = useState('')
  const [categoria, setCategoria] = useState<Categoria>('Amigos')

  const limparFormulario = () => {
    setNome('')
    setTelefone('')
    setEmail('')
    setAniversario('')
    setCategoria('Amigos')
    setIdEditando(null)
    setFormularioAberto(false)
  }

  const abrirCadastro = () => {
    limparFormulario()
    setFormularioAberto(true)
  }

  const abrirEdicao = (contato: Contato) => {
    setNome(contato.nome)
    setTelefone(contato.telefone)
    setEmail(contato.email)
    setAniversario(contato.aniversario)
    setCategoria(contato.categoria)
    setIdEditando(contato.id)
    setFormularioAberto(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const salvarContato = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()

    const telefoneLimpo = telefone.replace(/\D/g, '')

    if (telefoneLimpo.length !== 10 && telefoneLimpo.length !== 11) {
      alert('Informe um telefone válido com DDD.')
      return
    }

    if (aniversario) {
      const dataValida = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(aniversario)

      if (!dataValida) {
        alert('Informe a data do aniversariante no seguinte formato DD/MM/AAAA.')
        return
      }

      const dia = Number(dataValida[1])
      const mes = Number(dataValida[2])
      const ano = Number(dataValida[3])
      const data = new Date(ano, mes - 1, dia)

      if (
        data.getFullYear() !== ano ||
        data.getMonth() !== mes - 1 ||
        data.getDate() !== dia
      ) {
        alert('A data informada não é considerada válida!')
        return
      }
    }

    const dados = {
      nome: nome.trim(),
      telefone,
      email: email.trim(),
      aniversario,
      categoria
    }

    if (idEditando !== null) {
      dispatch(editar({ ...dados, id: idEditando }))
    } else {
      dispatch(adicionar(dados))
    }

    limparFormulario()
  }

  const excluirContato = (id: number) => {
    if (window.confirm('Têm certeza que deseja remover o contato? Uma vez realizada essa ação não pode ser desfeita!')) {
      dispatch(remover(id))
    }
  }

  return (
    <>
      <GlobalStyle />

      <Pagina>
        <Conteudo>
          <Cabecalho onNovoContato={abrirCadastro} />

          {formularioAberto && (
            <FormularioContato
              nome={nome}
              telefone={telefone}
              email={email}
              aniversario={aniversario}
              categoria={categoria}
              editando={idEditando !== null}
              onNome={setNome}
              onTelefone={setTelefone}
              onEmail={setEmail}
              onAniversario={setAniversario}
              onCategoria={setCategoria}
              onSalvar={salvarContato}
              onCancelar={limparFormulario}
            />
          )}

              <ListaContatos
                contatos={contatos}
                busca={busca}
                filtro={filtro}
                onBusca={setBusca}
                onFiltro={setFiltro}
                onEditar={abrirEdicao}
                onExcluir={excluirContato}
              />
        </Conteudo>
      </Pagina>
    </>
  )
}

export default App

