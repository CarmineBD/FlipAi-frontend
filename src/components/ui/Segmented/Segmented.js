import React from 'react';
import { Segmented } from 'antd';

const CustomSegmented = (props) => {
  return <Segmented {...props}>{props.children}</Segmented>;
};

export default CustomSegmented;
