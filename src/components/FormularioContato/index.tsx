import type { FormEvent } from "react";
import { IMaskInput } from "react-imask";

import type { Categoria } from "../../features/contatosSlice";

import { BotaoPrincipal } from "../Cabecalho/styles";
import { Painel, TituloSecao } from "../ListaContatos/styles";

import {
  Formulario,
  CampoGrupo,
  AcoesFormulario,
  BotaoCancelar,
} from "./styles";

type FormularioContatoProps = {
  nome: string;
  telefone: string;
  email: string;
  aniversario: string;
  categoria: Categoria;
  editando: boolean;
  onNome: (valor: string) => void;
  onTelefone: (valor: string) => void;
  onEmail: (valor: string) => void;
  onAniversario: (valor: string) => void;
  onCategoria: (valor: Categoria) => void;
  onSalvar: (evento: FormEvent<HTMLFormElement>) => void;
  onCancelar: () => void;
};

const categorias: Categoria[] = ["Família", "Amigos", "Trabalho"];

export const FormularioContato = ({
  nome,
  telefone,
  email,
  aniversario,
  categoria,
  editando,
  onNome,
  onTelefone,
  onEmail,
  onAniversario,
  onCategoria,
  onSalvar,
  onCancelar,
}: FormularioContatoProps) => {
  return (
    <Painel>
      <TituloSecao>{editando ? "Editar contato" : "Novo contato"}</TituloSecao>

      <Formulario onSubmit={onSalvar}>
        <CampoGrupo>
          Nome completo *
          <input
            type="text"
            placeholder="Ex.: Maria da Silva"
            value={nome}
            onChange={(e) => onNome(e.target.value)}
            required
          />
        </CampoGrupo>

        <CampoGrupo>
          Telefone *
          <IMaskInput
            mask="(00) 00000-0000"
            type="tel"
            placeholder="(00) 00000-0000"
            value={telefone}
            onAccept={(valor: string) => onTelefone(valor)}
            required
          />
        </CampoGrupo>

        <CampoGrupo>
          E-mail *
          <input
            type="email"
            placeholder="exemplo@email.com"
            value={email}
            onChange={(e) => onEmail(e.target.value)}
            required
          />
        </CampoGrupo>

        <CampoGrupo>
          Aniversário
          <IMaskInput
            mask="00/00/0000"
            placeholder="DD/MM/AAAA"
            value={aniversario}
            onAccept={(valor: string) => onAniversario(valor)}
          />
        </CampoGrupo>

        <CampoGrupo>
          Categoria
          <select
            value={categoria}
            onChange={(e) => onCategoria(e.target.value as Categoria)}
          >
            {categorias.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </CampoGrupo>

        <AcoesFormulario>
          <BotaoCancelar type="button" onClick={onCancelar}>
            Cancelar
          </BotaoCancelar>

          <BotaoPrincipal type="submit">
            {editando ? "Salvar alterações" : "Cadastrar"}
          </BotaoPrincipal>
        </AcoesFormulario>
      </Formulario>
    </Painel>
  );
};
