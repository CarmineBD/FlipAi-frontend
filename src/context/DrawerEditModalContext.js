// src/context/DrawerEditModalContext.js
import React, { createContext, useState, useContext, useCallback } from 'react';

const DrawerEditModalContext = createContext();

export const useDrawerEditModalContext = () => {
  return useContext(DrawerEditModalContext);
};

export const DrawerEditModalProvider = ({ children }) => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);

  const showDrawer = useCallback((productId) => {
    setDrawerVisible(true);
    setSelectedProductId(productId);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerVisible(false);
  }, []);

  const showEditModal = useCallback((productId) => {
    setEditModalVisible(true);
    setSelectedProductId(productId);
  }, []);

  const closeEditModal = useCallback(() => {
    setEditModalVisible(false);
  }, []);

  return (
    <DrawerEditModalContext.Provider
      value={{
        drawerVisible,
        editModalVisible,
        selectedProductId,
        showDrawer,
        closeDrawer,
        showEditModal,
        closeEditModal,
      }}
    >
      {children}
    </DrawerEditModalContext.Provider>
  );
};
