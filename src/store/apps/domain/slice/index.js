import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    domains: []
}

export const domains = createSlice({
    name: 'domains',
    initialState,
    reducers: {
        updateDomains: (state, action) => {
            state.domains = action?.payload
        }
    },
})

export const { updateDomains } = domains.actions

export default domains.reducer