import styled from "styled-components";
import { theme } from '../../styles/theme'

export const CabecalhoContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 35px;

  @media (max-width: 600px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const Marca = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;

  svg {
    color: ${theme.colors.primary};
  }

  h1 {
    font-family: Georgia, serif;
    font-size: 30px;
    color: ${theme.colors.title};
  }

  p {
    font-size: 13px;
    color: ${theme.colors.textMuted};
    margin-top: 4px;
  }
`;

export const BotaoPrincipal = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: 12px;
  padding: 12px 18px;
  background: ${theme.colors.primary};
  color: white;
  font-weight: bold;
  transition: 0.2s;

  &:hover {
    background: ${theme.colors.primaryHover};
    transform: translateY(-2px);
  }
`;
