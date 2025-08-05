import { combineReducers, createStore } from "redux";
import productReducer from "./productReducer";
import wishListReducer, {
  addWishListItem,
  removeWishListItem,
  WISHLIST_ADD_ITEM,
  WISHLIST_REMOVE_ITEM,
} from "./wishListReducer";
import cartReducer, {
  addCartItem,
  CART_ADD_ITEM,
  CART_DECREASE_QUANTITY,
  CART_INCREASE_QUANTITY,
  CART_REMOVE_ITEM,
  removeCartItem,
} from "./cartReducer";
import { decreaseCartItemQuantity } from "./cartReducer";
import { increaseCartItemQuantity } from "./cartReducer";
const reducer = combineReducers({
  products: productReducer,
  cartItems: cartReducer,
  wishList: wishListReducer,
});
export const store = createStore(
  reducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);
store.dispatch(addCartItem(1, 1));
store.dispatch(addCartItem(12, 1));
store.dispatch(addCartItem(15, 1));
store.dispatch(addCartItem(6, 1));
store.dispatch(removeCartItem(6));
store.dispatch(increaseCartItemQuantity(12));
store.dispatch(increaseCartItemQuantity(12));
store.dispatch(increaseCartItemQuantity(12));
store.dispatch(increaseCartItemQuantity(12));
store.dispatch(increaseCartItemQuantity(15));
store.dispatch(decreaseCartItemQuantity(12));
store.dispatch(addWishListItem(40));
store.dispatch(addWishListItem(41));
store.dispatch(addWishListItem(42));
store.dispatch(addWishListItem(43));
store.dispatch(addWishListItem(44));
store.dispatch(removeWishListItem(41));
