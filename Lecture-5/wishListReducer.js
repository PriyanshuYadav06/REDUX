export const WISHLIST_ADD_ITEM = "wishlist/addItem";
export const WISHLIST_REMOVE_ITEM = "wishlist/removeItem";
export function addWishListItem(id) {
  return {
    type: WISHLIST_ADD_ITEM,
    payload: { productId: id },
  };
}
export function removeWishListItem(id) {
  return {
    type: WISHLIST_REMOVE_ITEM,
    payload: { productId: id },
  };
}
export default function wishListReducer(state = [], action) {
  switch (action.type) {
    case WISHLIST_ADD_ITEM:
      return [...state, action.payload];
    case WISHLIST_REMOVE_ITEM:
      return state.filter(
        (wishListItem) => wishListItem.productId !== action.payload.productId
      );
    default:
      return state;
  }
}
