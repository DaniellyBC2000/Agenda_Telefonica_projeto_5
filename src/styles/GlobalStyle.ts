import { createGlobalStyle } from 'styled-components'
import { theme } from './theme'

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Trebuchet MS', sans-serif;
    background: ${theme.colors.background};
    color: ${theme.colors.text};
}

button, input, select {
    font: inherit;
}

button {
    cursor: pointer;
}
`