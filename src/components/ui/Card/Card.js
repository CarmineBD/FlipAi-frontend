import React from 'react';
import { Card } from 'antd';

const CustomCard = (props) => {
  return <Card {...props}>{props.children}</Card>;
};

export default CustomCard;
