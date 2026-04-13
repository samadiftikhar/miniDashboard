import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchProductsAPI } from './productAPI'

export interface Product {
    id: number
    title: string
    price: number
    image: string
}

interface ProductState {
    items: Product[]
    loading: boolean
    error: string | null
}

const initialState: ProductState = {
    items: [],
    loading: false,
    error: null,
}

// THUNK
export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (_, { rejectWithValue }) => {
        try {
            return await fetchProductsAPI()
        } catch (error: any) {
            return rejectWithValue(error.message)
        }
    }
)

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })
    },
})

export default productSlice.reducer