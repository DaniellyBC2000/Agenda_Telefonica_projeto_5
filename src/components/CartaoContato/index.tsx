import {
  Phone,
  Mail,
  Cake,
  Pencil,
  Trash2,
  Users,
  BriefcaseBusiness,
  Heart,
} from "lucide-react";

import type { Contato } from "../../features/contatosSlice";

import {
  Cartao,
  TopoCartao,
  CategoriaTag,
  Informacao,
  Acoes,
  BotaoAcao,
  BotaoExcluir,
} from "./styles";

type CartaoContatoProps = {
  contato: Contato;
  onEditar: (contato: Contato) => void;
  onExcluir: (id: number) => void;
};

export const CartaoContato = ({
  contato,
  onEditar,
  onExcluir,
}: CartaoContatoProps) => {
  return (
    <Cartao>
      <TopoCartao>
        <div>
          <h3>{contato.nome}</h3>
          <CategoriaTag>{contato.categoria}</CategoriaTag>
        </div>

        {contato.categoria === "Família" ? (
          <Heart size={19} color="#d17c91" />
        ) : contato.categoria === "Amigos" ? (
          <Users size={19} color="#d17c91" />
        ) : (
          <BriefcaseBusiness size={19} color="#d17c91" />
        )}
      </TopoCartao>

      <Informacao>
        <Phone size={15} />
        {contato.telefone}
      </Informacao>

      <Informacao>
        <Mail size={15} />
        {contato.email}
      </Informacao>

      {contato.aniversario && (
        <Informacao>
          <Cake size={15} />
          {contato.aniversario}
        </Informacao>
      )}

      <Acoes>
        <BotaoAcao onClick={() => onEditar(contato)}>
          <Pencil size={14} />
          Editar
        </BotaoAcao>

        <BotaoExcluir onClick={() => onExcluir(contato.id)}>
          <Trash2 size={14} />
          Remover
        </BotaoExcluir>
      </Acoes>
    </Cartao>
  );
};
