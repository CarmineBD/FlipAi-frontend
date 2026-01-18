import React from 'react';
import { DatePicker } from 'antd';

const CustomDatePicker = (props) => {
  return <DatePicker {...props}>{props.children}</DatePicker>;
};

export default CustomDatePicker;
