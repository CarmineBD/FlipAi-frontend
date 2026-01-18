import React from 'react';
import { Collapse } from 'antd';

const CustomCollapse = (props) => {
  return <Collapse {...props}>{props.children}</Collapse>;
};

export default CustomCollapse;
