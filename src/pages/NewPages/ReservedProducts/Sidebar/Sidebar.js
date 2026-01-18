import React, { useState } from 'react';
import { Layout, Button } from 'antd';

const { Sider } = Layout;

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
      <Button onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? 'Expandir' : 'Colapsar'}
      </Button>
    </Sider>
  );
};

export default Sidebar;
