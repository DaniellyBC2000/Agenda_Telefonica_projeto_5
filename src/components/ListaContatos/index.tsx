import { Search, X, Heart } from "lucide-react";

import type { Contato, Categoria } from "../../features/contatosSlice";

import { CartaoContato } from "../CartaoContato";

import {
  Painel,
  BarraFerramentas,
  Busca,
  Filtros,
  BotaoFiltro,
  TituloSecao,
  GradeContatos,
  Mensagem,
  Contador,
} from "./styles";

type ListaContatosProps = {
  contatos: Contato[];
  busca: string;
  filtro: string;
  onBusca: (valor: string) => void;
  onFiltro: (valor: string) => void;
  onEditar: (contato: Contato) => void;
  onExcluir: (id: number) => void;
};

const categorias: Categoria[] = ["Família", "Amigos", "Trabalho"];

export const ListaContatos = ({
  contatos,
  busca,
  filtro,
  onBusca,
  onFiltro,
  onEditar,
  onExcluir,
}: ListaContatosProps) => {
  const contatosFiltrados = contatos
    .filter((contato) => {
      const correspondeBusca = contato.nome
        .toLowerCase()
        .includes(busca.toLowerCase());

      const correspondeCategoria =
        filtro === "Todos" || contato.categoria === filtro;

      return correspondeBusca && correspondeCategoria;
    })
    .sort((a, b) => a.nome.localeCompare(b.nome));

  const quantidade = (categoriaFiltro: string) => {
    if (categoriaFiltro === "Todos") return contatos.length;

    return contatos.filter((contato) => contato.categoria === categoriaFiltro)
      .length;
  };

  return (
    <Painel>
      <BarraFerramentas>
        <Busca>
          <Search size={18} />

          <input
            type="search"
            placeholder="Buscar contato..."
            value={busca}
            onChange={(e) => onBusca(e.target.value)}
          />

          {busca && (
            <button
              type="button"
              onClick={() => onBusca("")}
              aria-label="Limpar busca"
              style={{
                border: 0,
                background: "none",
                color: "#b27b8b",
              }}
            >
              <X size={16} />
            </button>
          )}
        </Busca>

        <Filtros>
          {["Todos", ...categorias].map((item) => (
            <BotaoFiltro
              key={item}
              type="button"
              $ativo={filtro === item}
              onClick={() => onFiltro(item)}
            >
              {item} ({quantidade(item)})
            </BotaoFiltro>
          ))}
        </Filtros>
      </BarraFerramentas>

      <TituloSecao>Meus contatos</TituloSecao>

      <Contador>{contatosFiltrados.length} contato(s) encontrado(s)</Contador>

      {contatosFiltrados.length === 0 ? (
        <Mensagem>
          <Heart size={30} />

          {contatos.length === 0
            ? "Sua agenda ainda está vazia. Que tal adicionar o primeiro contato?"
            : "Nenhum contato encontrado com esses filtros."}
        </Mensagem>
      ) : (
        <GradeContatos>
          {contatosFiltrados.map((contato) => (
            <CartaoContato
              key={contato.id}
              contato={contato}
              onEditar={onEditar}
              onExcluir={onExcluir}
            />
          ))}
        </GradeContatos>
      )}
    </Painel>
  );
};
