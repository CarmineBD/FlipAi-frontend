import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Layout } from 'antd';
import { MailOutlined } from '@ant-design/icons';
import './Nav.css'; // Opcional, para estilos adicionales

const { Header } = Layout;

const Nav = () => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    navigate(`/${e.key}`);
  };

  return (
    <Header style={{ display: 'flex', alignItems: 'center', paddingLeft: 0 }}>
      <div className="demo-logo" />
      <Menu
        theme="dark"
        mode="horizontal"
        defaultSelectedKeys={['2']}
        onClick={handleClick}
        items={[
          { key: 'osrs', label: 'osrs' },
          {
            key: 'ReservedProducts',
            label: 'ReservedProducts',
          },
          {
            key: 'old_ReservedProducts',
            label: 'old_ReservedProducts',
          },
        ]}
        style={{ flex: 1, minWidth: 0 }}
      />
    </Header>
  );
};

export default Nav;
