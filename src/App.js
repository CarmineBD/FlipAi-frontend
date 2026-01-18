import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Layout } from 'antd';
import ReservedProducts from './pages/Products/ReservedProducts';
import NewReservedProducts from './pages/NewPages/ReservedProducts/NewReservedProducts';
import ProductsTable from './pages/NewPages/ReservedProducts/ProductsTable';
import Osrs from './pages/Osrs/Osrs';
import Nav from './components/Nav/Nav';
import './App.css';

const { Header, Content } = Layout;

const App = () => {
  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ position: 'fixed', zIndex: 100, width: '100%' }}>
          <Nav />
        </Header>
        EditProductModalEditProductModal
        <Content style={{ padding: '0', marginTop: 64 }}>
          <Routes>
            <Route path="/" element={<ReservedProducts />} />
            <Route path="/osrs" element={<Osrs />} />
            <Route path="/ReservedProducts" element={<NewReservedProducts />} />
            <Route
              path="/old_ReservedProducts"
              element={<ReservedProducts />}
            />
          </Routes>
        </Content>
      </Layout>
    </Router>
  );
};

export default App;
