import React, { createContext, useContext, useState, useEffect } from 'react';
import { useResults } from '../context/ResultsContext';

const FiltersContext = createContext();

const removeEmptyValues = (obj) => {
  if (Array.isArray(obj)) {
    const filteredArray = obj
      .map(removeEmptyValues)
      .filter(
        (val) =>
          val !== null &&
          val !== undefined &&
          !(Array.isArray(val) && val.length === 0) &&
          !(
            typeof val === 'object' &&
            !Array.isArray(val) &&
            Object.keys(val).length === 0
          )
      );
    return filteredArray.length > 0 ? filteredArray : undefined;
  } else if (typeof obj === 'object' && obj !== null) {
    const filteredObject = Object.fromEntries(
      Object.entries(obj)
        .map(([key, val]) => [key, removeEmptyValues(val)])
        .filter(([_, val]) => val !== null && val !== undefined)
    );
    return Object.keys(filteredObject).length > 0 ? filteredObject : undefined;
  }
  return obj;
};

export const FiltersProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    page: 1,
    size: 50,
    order_by: 'reservation_date_desc',
  });

  const { addResults, setLoading, setLoadingSize, addResultsSize } =
    useResults();

  const callWithFilters = async (customFilters = filters) => {
    getProducts(customFilters);
    getProductsSize(customFilters);
  };

  const getProducts = async (customFilters = filters) => {
    setLoading(true);
    console.log('Llamando al backend con los filtros:', customFilters);
    try {
      const response = await fetch('http://localhost:3001/api/getProducts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(customFilters),
      });
      const data = await response.json();
      console.log('Datos recibidos del backend:', data);
      addResults(data.products);
    } catch (error) {
      console.error('Error cargando los datos del backend:', error);
    }
  };

  const getProductsSize = async (customFilters = filters) => {
    setLoadingSize(true);
    console.log('Llamando al backend con los filtros:', customFilters);
    try {
      const response = await fetch(
        'http://localhost:3001/api/getProductsSize',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(customFilters),
        }
      );
      const data = await response.json();
      console.log('Datos recibidos del backend:', data);
      addResultsSize(data.total);
    } catch (error) {
      console.error('Error cargando los datos del backend:', error);
    }
  };

  const updateFilters = (key, value, refresh = false) => {
    setFilters((prev) => {
      const newFilters = { ...prev, [key]: value };
      const cleanedFilters = removeEmptyValues(newFilters) || {};
      console.log('Filtros actualizados:', cleanedFilters);

      if (refresh) {
        callWithFilters(cleanedFilters);
      }

      return cleanedFilters;
    });
  };

  // useEffect(() => {
  //   callWithFilters(filters);
  // }, []); // Se ejecuta solo una vez al montar el componente

  return (
    <FiltersContext.Provider
      value={{ filters, updateFilters, callWithFilters }}
    >
      {children}
    </FiltersContext.Provider>
  );
};

export const useFilters = () => useContext(FiltersContext);
