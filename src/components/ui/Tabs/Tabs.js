import React from 'react';
import { Tabs } from 'antd';

const CustomTabs = (props) => {
  return <Tabs {...props}>{props.children}</Tabs>;
};

export default CustomTabs;
