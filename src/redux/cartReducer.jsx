import { add_to_cart, clear_cart } from './cartAction.js'; 
const initialState = {
    cart: [],
};

export const Reducer = (state = initialState, action) => {
    switch (action.type) {
        case add_to_cart:
            return {
                ...state,
                cart: [...state.cart, action.payload]
            };
        case clear_cart:
            return {
                ...state,
                cart: []
            };
        // Add this default case
        default:
            return state;
    }
};