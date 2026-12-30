import styled from 'styled-components'
import { theme } from '../../styles/theme'


export const Formulario = styled.form`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

export const CampoGrupo = styled.label`
  display: flex;
  flex-direction: column;
  gap: 7px;
  color: ${theme.colors.textSecondary};
  font-size: 13px;
  font-weight: bold;

  input, select {
    width: 100%;
    min-width: 0;
    padding: 11px 12px;
    border: 1px solid ${theme.colors.border};
    border-radius: 9px;
    outline: none;
    background: ${theme.colors.surfaceSoft};
    color: ${theme.colors.text};
    font-weight: normal;

    &:focus {
      border-color: ${theme.colors.primary};
      box-shadow: 0 0 0 3px ${theme.colors.text};
    }
  }
`

export const AcoesFormulario = styled.div`
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
`

export const BotaoCancelar = styled.button`
  border: 1px solid ${theme.colors.border};
  border-radius: 10px;
  padding: 11px 16px;
  background: white;
  color: ${theme.colors.textMuted};
`