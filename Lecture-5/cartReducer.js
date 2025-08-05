// Actions Types
export const CART_ADD_ITEM = "cart/addItem";
export const CART_REMOVE_ITEM = "cart/removeItem";
export const CART_INCREASE_QUANTITY = "cart/increase/quantity";
export const CART_DECREASE_QUANTITY = "cart/decrease/quantity";
// action Creators
export function decreaseCartItemQuantity(id) {
  return {
    type: CART_DECREASE_QUANTITY,
    payload: { productId: id },
  };
}
export function increaseCartItemQuantity(id) {
  return {
    type: CART_INCREASE_QUANTITY,
    payload: { productId: id },
  };
}
export function addCartItem(id, q) {
  return {
    type: CART_ADD_ITEM,
    payload: { productId: id, quantity: q },
  };
}
export function removeCartItem(id) {
  return {
    type: CART_REMOVE_ITEM,
    payload: { productId: id },
  };
}
// Reducer
export default function cartReducer(state = [], action) {
  switch (action.type) {
    case CART_ADD_ITEM:
      return [...state, action.payload];
    case CART_REMOVE_ITEM:
      return state.filter((cartItem) => {
        return cartItem.productId !== action.payload.productId;
      });
    case CART_INCREASE_QUANTITY:
      return state.map((cartItem) => {
        if (cartItem.productId === action.payload.productId) {
          return { ...cartItem, quantity: cartItem.quantity + 1 };
        }
        return cartItem;
      });
    case CART_DECREASE_QUANTITY:
      return state
        .map((cartItem) => {
          if (cartItem.productId === action.payload.productId) {
            return { ...cartItem, quantity: cartItem.quantity - 1 };
          }
          return cartItem;
        })
        .filter((cartItem) => cartItem.quantity > 0);
    default:
      return state;
  }
}
