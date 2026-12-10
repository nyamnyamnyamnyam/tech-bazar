import React, { createContext, useState, useEffect } from "react";
import { getCategories, getConditions } from "../api";

export const CategContext = createContext();

export const CategProvider = ({ children }) => {
  const [categories, setCategories] = useState(null);
  const [conditions, setConditions] = useState(null);

  useEffect(() => {
    getCategories().then(setCategories);
    getConditions().then(setConditions);
  }, []);


  return (
    <CategContext.Provider value={{ categories, conditions }}>
      {children}
    </CategContext.Provider>
  );
};
