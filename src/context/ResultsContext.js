import React, { createContext, useState, useContext, useEffect } from 'react';

// Crear el contexto
const ResultsContext = createContext();

// Proveedor del contexto
export const ResultsProvider = ({ children }) => {
  const [results, setResults] = useState([]);
  const [size, setSize] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingSize, setLoadingSize] = useState(true);

  const clearResults = () => setResults([]);
  const addResults = (newResults) => setResults(newResults);
  const addResultsSize = (newResults) => setSize(newResults);

  // Efecto para loggear los resultados cuando cambien
  useEffect(() => {
    console.log('ResultsContext.js resultados actualizados:', results);
  }, [results]);

  return (
    <ResultsContext.Provider
      value={{
        results,
        setResults,
        addResults,
        clearResults,
        loading,
        setLoading,
        loadingSize,
        setLoadingSize,
        setSize,
        size,
        addResultsSize,
      }}
    >
      {children}
    </ResultsContext.Provider>
  );
};

// Hook personalizado para usar el contexto
export const useResults = () => useContext(ResultsContext);
