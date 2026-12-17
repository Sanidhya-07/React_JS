import React, { createContext } from "react";
import Comp_A from "./components/Comp_A";

export const Data = createContext();

const App = () => {
  const name = "Sanidhya";

  return (
    <div>
      <Data.Provider value={name}>
        <Comp_A />
      </Data.Provider>
    </div>
  );
};

export default App;
