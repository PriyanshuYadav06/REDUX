import { createStore } from "redux";
console.log("Hello");
let reduxState = {
  post: 0,
  name: "Priyanshu Yadav",
  age: 26,
};
const initialState = {
  post: 0,
  name: "Priyanshu Yadav",
  age: 26,
};
// VARIBLE
const INCREMENT = "post/increment";
const DECREMENT = "post/decrement";
const INCREMENT_BY = "post/incrementBy";
const DECREMENT_BY = "post/decrementBy";
// Redux-Reducer
function reducer(state = initialState, action) {
  // if (action.type === INCREMENT) return { ...state, post: state.post + 1 };
  // else if (action.type === DECREMENT) return { ...state, post: state.post - 1 };
  // else if (action.type === INCREMENT_BY)
  //   return { ...state, post: (state.post += action.payload) };
  // else if (action.type === DECREMENT_BY)
  //   return { ...state, post: (state.post -= action.payload) };
  // return state;
  switch (action.type) {
    case INCREMENT:
      return { ...state, post: state.post + 1 };
    case DECREMENT:
      return { ...state, post: state.post - 1 };
    case INCREMENT_BY:
      return { ...state, post: state.post + action.payload };
    case DECREMENT_BY:
      return { ...state, post: state.post - action.payload };
    default:
      return state;
  }
}
// what redux will Do
// console.log(reduxState);
// reduxState = reducer(reduxState, { type: "post/increment" });
// console.log(reduxState);
// reduxState = reducer(reduxState, { type: "post/increment" });
// console.log(reduxState);
// reduxState = reducer(reduxState, { type: "post/decrement" });
// console.log(reduxState);
// reduxState = reducer(reduxState, {
//   type: "post/incrementBy",
//   payload: 10,
// });
// console.log(reduxState);
// reduxState = reducer(reduxState, {
//   type: "post/decrementBy",
//   payload: 2,
// });
// console.log(reduxState);
const store = createStore(
  reducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);
console.log(store);
// console.log(store.getState());
store.subscribe(() => {
  console.log(store.getState());
});
store.dispatch({ type: INCREMENT });
store.dispatch({ type: DECREMENT });
store.dispatch({ type: INCREMENT_BY, payload: 1000 });
store.dispatch({ type: DECREMENT_BY, payload: 1000 });
