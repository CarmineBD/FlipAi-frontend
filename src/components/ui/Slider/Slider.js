import React from 'react';
import { Slider } from 'antd';

const CustomSlider = (props) => {
  return <Slider {...props}>{props.children}</Slider>;
};

export default CustomSlider;
