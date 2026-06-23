import { createSlice } from '@reduxjs/toolkit'

export const counterSlice = createSlice({
    name: 'product_cart',
    initialState: {
        product: [], // List of items in the cart
    },
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.product.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.product.push({ ...action.payload, quantity: 1 });
            }
        },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.product.find(item => item.id === id);
            if (item) {
                item.quantity = quantity;
            }
        },
        removeFromCart: (state, action) => {
            state.product = state.product.filter(item => item.id !== action.payload);
        }
    },
})

export const { addToCart, updateQuantity, removeFromCart } = counterSlice.actions
export default counterSlice.reducer