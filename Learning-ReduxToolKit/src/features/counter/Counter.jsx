import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
  decrementByAmount,
} from "./counterSlice";
export default function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [countby, setCountby] = useState(1);
  function handleChange(e) {
    setCountby(e.target.value);
  }
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-10 bg-gray-100 p-4">
        <h1 className="text-4xl font-bold text-gray-800">CounterApp+Redux</h1>
        <span className="text-6xl font-semibold text-blue-600">{count}</span>
        <input
          className="border-2 p-1.5"
          placeholder="enter number"
          type="number"
          onChange={(e) => handleChange(e)}
        />
        <div className="flex gap-6">
          <button
            onClick={() => {
              dispatch(increment());
            }}
            className="bg-green-500 hover:bg-green-600 text-white text-xl font-semibold px-6 py-2 rounded-lg shadow-md transition duration-200"
          >
            +
          </button>
          <button
            onClick={() => {
              dispatch(decrement());
            }}
            className="bg-red-500 hover:bg-red-600 text-white text-xl font-semibold px-6 py-2 rounded-lg shadow-md transition duration-200"
          >
            -
          </button>
        </div>
        <div className="flex gap-6 flex-row-reverse">
          <button
            onClick={() => {
              dispatch(decrementByAmount(Number(countby)));
            }}
            className="bg-red-500 hover:bg-red-600 text-white text-xl font-semibold px-6 py-2 rounded-lg shadow-md transition duration-200"
          >
            decrementBy
          </button>
          <button
            onClick={() => {
              dispatch(incrementByAmount(Number(countby)));
            }}
            className=" bg-green-500 hover:bg-green-600 text-white text-xl font-semibold px-6 py-2 rounded-lg shadow-md transition duration-200"
          >
            IncrementBy
          </button>
        </div>
      </div>
    </>
  );
}
