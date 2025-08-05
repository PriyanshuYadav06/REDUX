import { createStore } from "redux";
import { productsList } from "./productsList";
const initialState = {
  products: productsList,
  cartItems: [],
  wishList: [],
};
const CART_ADD_ITEM = "cart/addItem";
const CART_REMOVE_ITEM = "cart/removeItem";
const CART_INCREASE_QUANTITY = "cart/increase/quantity";
const CART_DECREASE_QUANTITY = "cart/decrease/quantity";
const WISHLIST_ADD_ITEM = "wishlist/addItem";
const WISHLIST_REMOVE_ITEM = "wishlist/removeItem";
function reducer(state = initialState, action) {
  switch (action.type) {
    case CART_ADD_ITEM:
      return {
        ...state,
        cartItems: [...state.cartItems, action.payload],
      };
    case CART_REMOVE_ITEM:
      return {
        ...state,
        cartItems: state.cartItems.filter((cartItem) => {
          if (cartItem.productId !== action.payload.productId) return cartItem;
        }),
      };
    case CART_INCREASE_QUANTITY:
      return {
        ...state,
        cartItems: state.cartItems.map((cartItem) => {
          if (cartItem.productId === action.payload.productId) {
            return { ...cartItem, quantity: cartItem.quantity + 1 };
          }
          return cartItem;
        }),
      };
    case CART_DECREASE_QUANTITY:
      return {
        ...state,
        cartItems: state.cartItems
          .map((cartItem) => {
            if (cartItem.productId === action.payload.productId) {
              return { ...cartItem, quantity: cartItem.quantity - 1 };
            }
            return cartItem;
          })
          .filter((cartItem) => cartItem.quantity > 0),
      };
    case WISHLIST_ADD_ITEM:
      return {
        ...state,
        wishList: [...state.wishList, action.payload],
      };
    case WISHLIST_REMOVE_ITEM:
      return {
        ...state,
        wishList: state.wishList.filter((wishListItem) => {
          if (wishListItem.productId !== action.payload.productId) {
            return wishListItem;
          }
        }),
      };
    default:
      return state;
  }
}
const store = createStore(
  reducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);
store.dispatch({
  type: CART_ADD_ITEM,
  payload: { productId: 1, quantity: 1 },
});
store.dispatch({
  type: CART_ADD_ITEM,
  payload: { productId: 12, quantity: 1 },
});
store.dispatch({
  type: CART_ADD_ITEM,
  payload: { productId: 15, quantity: 1 },
});
store.dispatch({
  type: CART_ADD_ITEM,
  payload: { productId: 6, quantity: 1 },
});
store.dispatch({
  type: CART_REMOVE_ITEM,
  payload: { productId: 6 },
});
store.dispatch({
  type: CART_INCREASE_QUANTITY,
  payload: { productId: 12 },
});
store.dispatch({
  type: CART_INCREASE_QUANTITY,
  payload: { productId: 12 },
});
store.dispatch({
  type: CART_INCREASE_QUANTITY,
  payload: { productId: 12 },
});
store.dispatch({
  type: CART_INCREASE_QUANTITY,
  payload: { productId: 12 },
});
store.dispatch({
  type: CART_INCREASE_QUANTITY,
  payload: { productId: 15 },
});
store.dispatch({
  type: CART_DECREASE_QUANTITY,
  payload: { productId: 12 },
});
store.dispatch({
  type: WISHLIST_ADD_ITEM,
  payload: { productId: 40 },
});
store.dispatch({
  type: WISHLIST_ADD_ITEM,
  payload: { productId: 41 },
});
store.dispatch({
  type: WISHLIST_ADD_ITEM,
  payload: { productId: 42 },
});
store.dispatch({
  type: WISHLIST_ADD_ITEM,
  payload: { productId: 43 },
});
store.dispatch({
  type: WISHLIST_ADD_ITEM,
  payload: { productId: 44 },
});
store.dispatch({
  type: WISHLIST_REMOVE_ITEM,
  payload: { productId: 41 },
});
