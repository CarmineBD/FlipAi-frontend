import React from 'react';
import { List } from 'antd';

const CustomList = (props) => {
  return <List {...props}>{props.children}</List>;
};

export default CustomList;
