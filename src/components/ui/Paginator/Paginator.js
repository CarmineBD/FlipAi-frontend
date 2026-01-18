import React from 'react';
import { Pagination } from 'antd';

const CustomPaginator = (props) => {
  return <Pagination {...props}>{props.children}</Pagination>;
};

export default CustomPaginator;
