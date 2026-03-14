import React, { useReducer } from "react";

function reducer(state, action) {
  if (action === "increment") {
    return state + 1;
  }
  if (action === "decrement") {
    return state - 1;
  }
  return state;
}

function Redu() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch("increment")}>Increase</button>
      <button onClick={() => dispatch("decrement")}>Decrease</button>
    </>
  );
}

export default Redu;
//useReducer(reducer, 0) → initial value is 0.

//dispatch("increment") → sends action to reducer.

//reducer() updates the state.