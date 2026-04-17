import React, { createContext, useState } from "react";

export const HandoverContext = createContext();

export const HandoverProvider = ({ children }) => {
  const [handovers, setHandovers] = useState([]);

  const addHandover = (handover) => {
    setHandovers([...handovers, handover]);
  };

  return (
    <HandoverContext.Provider value={{ handovers, addHandover }}>
      {children}
    </HandoverContext.Provider>
  );
};
