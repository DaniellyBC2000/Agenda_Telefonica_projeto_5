import styled from "styled-components";
import { theme } from '../../styles/theme'

export const Cartao = styled.article`
  border: 1px solid ${theme.colors.borderSoft};
  border-radius: 14px;
  padding: 18px;
  background: ${theme.colors.surfaceSoft};
`;

export const TopoCartao = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 16px;

  h3 {
    font-family: Georgia, serif;
    font-size: 19px;
    color: ${theme.colors.textSecondary};
    overflow-wrap: anywhere;
  }
`;

export const CategoriaTag = styled.span`
  display: inline-block;
  margin-top: 7px;
  padding: 4px 9px;
  border-radius: 20px;
  background: ${theme.colors.highlight};
  color: ${theme.colors.primaryHover};
  font-size: 11px;
`;

export const Informacao = styled.p`
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 10px 0;
  font-size: 13px;
  color: ${theme.colors.textSecondary};
  overflow-wrap: anywhere;

  svg {
    flex-shrink: 0;
    color: ${theme.colors.primary};
  }
`;

export const Acoes = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 17px;
  padding-top: 13px;
  border-top: 1px solid ${theme.colors.surfaceSoft};
`;

export const BotaoAcao = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  flex: 1;
  border: none;
  border-radius: 8px;
  padding: 8px;
  background: ${theme.colors.background};
  color: ${theme.colors.title};
  font-size: 12px;

  &:hover {
    background: ${theme.colors.highlight};
  }
`;

export const BotaoExcluir = styled(BotaoAcao)`
  background: ${theme.colors.background};
  color: ${theme.colors.danger};

  &:hover {
    background: ${theme.colors.highlight};
  }
`;
