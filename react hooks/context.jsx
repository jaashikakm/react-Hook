import React, { createContext, useContext } from "react";

const UserContext = createContext();

function App() {
  const user = "John";

  return (
    <UserContext.Provider value={user}>
      <h1>Main Component</h1>
      <Child />
    </UserContext.Provider>
  );
}

function Child() {
  const user = useContext(UserContext);

  return <h2>Welcome {user}</h2>;
}

export default App;
//createContext() → creates the context.

//UserContext.Provider → sends the value (John).

//useContext(UserContext) → receives the value in Child/*