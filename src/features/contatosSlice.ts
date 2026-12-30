
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type Categoria = 'Família' | 'Amigos' | 'Trabalho'

export interface Contato {
    id: number
    nome: string
    telefone: string
    email: string
    aniversario: string
    categoria: Categoria
}

type ContatosState = {
    itens: Contato[]
}

const initialState: ContatosState = {
    itens: [
        {
            id: 1,
            nome: 'Luciene Oliveira',
            telefone: '(11) 11111-1111',
            email: 'Lu_oli@email.com',
            aniversario: '27/08/2003',
            categoria: 'Amigos'
        },

        {
            id: 2,
            nome: 'Fabiane Gomes',
            telefone: '(22) 22222-2222',
            email: 'Fa_Gomes@email.com',
            aniversario: '16/05/2009',
            categoria: 'Família'
        },
        {
            id: 3,
            nome: 'Rafaella',
            telefone: '(33) 33333-3333',
            email: 'Rafaella@email.com',
            aniversario: '24/07/1996',
            categoria: 'Amigos'
        },
    ]
}

const contatosSlice = createSlice({
    name: 'contatos',
    initialState,
    reducers: {
        adicionar: (state, action: PayloadAction<Omit<Contato, 'id'>>) => {
            const novoId =
                state.itens.length > 0
                    ? Math.max(...state.itens.map((contato) => contato.id)) + 1
                    : 1

            state.itens.push({
                ...action.payload,
                id: novoId
            })
        },

        editar: (state, action: PayloadAction<Contato>) => {
            const indice = state.itens.findIndex(
                (contato) => contato.id === action.payload.id
            )

            if (indice !== -1) {
                state.itens[indice] = action.payload
            }
        },

        remover: (state, action: PayloadAction<number>) => {
            state.itens = state.itens.filter(
                (contato) => contato.id !== action.payload
            )
        }
    }
})

export const { adicionar, editar, remover } = contatosSlice.actions

export default contatosSlice.reducer
