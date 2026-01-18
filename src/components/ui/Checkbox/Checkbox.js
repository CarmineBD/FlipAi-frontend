import React from 'react';
import { Checkbox } from 'antd';

const CustomCheckbox = (props) => {
  return <Checkbox {...props}>{props.children}</Checkbox>;
};

export default CustomCheckbox;
