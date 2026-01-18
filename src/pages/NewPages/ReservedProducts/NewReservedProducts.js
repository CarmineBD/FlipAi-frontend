import React, { useState, useCallback } from 'react';
import { Layout, theme, Button } from 'antd';
import { MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import SiderContent from './SiderContent/SiderContent';
import MainContent from './MainContent';
import SearchBar from './Searchbar/SearchBar';
import { FiltersProvider } from '../../../context/FiltersContext';
import { ResultsProvider } from '../../../context/ResultsContext';
import BottomBar from './BottomBar/BottomBar';
import ProductDrawer from './ProductDrawer/ProductDrawer';
import EditProductModal from './EditProductModal/EditProductModal';

const { Header, Sider, Content } = Layout;

const NewReservedProducts = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);

  console.log('NewReservedProducts component has been rendered');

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
    <ResultsProvider>
      <FiltersProvider>
        <Layout style={{ minHeight: '100vh' }}>
          <Sider
            collapsible
            collapsed={collapsed}
            onCollapse={setCollapsed}
            width={360}
            style={{
              overflow: 'auto',
              height: '100vh',
              position: 'fixed',
              padding: 0,
              left: 0,
              top: 64,
              bottom: 0,
              background: '#f0f0f0',
              zIndex: 1,
            }}
          >
            <SiderContent collapsed={collapsed} />
          </Sider>
          <Layout
            style={{
              marginLeft: collapsed ? 80 : 360,
              transition: 'margin-left 0.2s',
            }}
          >
            <Content className="container p-0">
              <MainContent
                className="row"
                showDrawer={showDrawer}
                showEditModal={showEditModal}
              />
            </Content>
          </Layout>
        </Layout>
        <ProductDrawer
          visible={drawerVisible}
          onClose={closeDrawer}
          productId={selectedProductId}
        />
        <EditProductModal
          visible={editModalVisible}
          onClose={closeEditModal}
          productId={selectedProductId}
        />
      </FiltersProvider>
    </ResultsProvider>
  );
};

export default NewReservedProducts;
