export const Add_to_Cart = "Add to cart";
export const Clear_cart = "Clear_cart";
export const cartAction = (data) => {
    return {
        type:Add_to_cart,
        playload: data
    }
    
}
export const clearCart=() => {
    return {
        type: Clear_cart
    }
}