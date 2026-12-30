import { BookHeart, Plus } from 'lucide-react'

import {
  CabecalhoContainer,
  Marca,
  BotaoPrincipal
} from './styles'

type CabecalhoProps = {
  onNovoContato: () => void
}

export const Cabecalho = ({ onNovoContato }: CabecalhoProps) => {
  return (
    <CabecalhoContainer>
      <Marca>
        <BookHeart size={43} strokeWidth={1.6} />

        <div>
          <h1>Agenda Telefônica</h1>
          <p>Seus contatos sempre a mão!</p>
        </div>
      </Marca>

      <BotaoPrincipal onClick={onNovoContato}>
        <Plus size={18} />
        Novo contato
      </BotaoPrincipal>
    </CabecalhoContainer>
  )
}