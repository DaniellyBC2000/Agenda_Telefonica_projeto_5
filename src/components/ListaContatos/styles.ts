import styled from 'styled-components'
import { theme } from '../../styles/theme'

export const Painel = styled.section`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.borderSoft};
  border-radius: 18px;
  padding: 25px;
  box-shadow: 0 5px 20px ${theme.colors.painel};
  margin-bottom: 25px;
`

export const BarraFerramentas = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 22px;
`

export const Busca = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  flex: 1;
  min-width: 200px;
  max-width: 380px;
  border: 1px solid ${theme.colors.border};
  border-radius: 10px;
  padding: 10px 12px;
  color: ${theme.colors.search};

  input {
    width: 100%;
    border: none;
    outline: none;
    color: ${theme.colors.text};
    background: transparent;
  }
`

export const Filtros = styled.div`
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
`

export const BotaoFiltro = styled.button<{ $ativo: boolean }>`
  border: 1px solid ${({ $ativo }) => $ativo ? '${theme.colors.primary}' : '${theme.colors.border}'};
  background: ${({ $ativo }) => $ativo ? '${theme.colors.surfaceSoft}' : '${theme.colors.surface}'};
  color: ${({ $ativo }) => $ativo ? '${theme.colors.title}' : '${theme.colors.textSecondary}'};
  border-radius: 20px;
  padding: 8px 13px;
  font-size: 13px;
`

export const TituloSecao = styled.h2`
  font-family: Georgia, serif;
  color: ${theme.colors.title};
  font-size: 22px;
  margin-bottom: 18px;
`

export const GradeContatos = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 15px;
`

export const Mensagem = styled.p`
  text-align: center;
  color: ${theme.colors.textMuted};
  padding: 35px 10px;
  font-size: 14px;

  svg {
    display: block;
    margin: 0 auto 12px;
    color: ${theme.colors.primary};
  }
`

export const Contador = styled.p`
  color: ${theme.colors.textMuted};
  font-size: 13px;
  margin-bottom: 15px;
`