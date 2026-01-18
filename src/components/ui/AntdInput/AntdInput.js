import React from 'react';
import { Input } from 'antd';

const CustomInput = (props) => {
  return <Input {...props}>{props.children}</Input>;
};

export default CustomInput;
