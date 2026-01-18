import React from 'react';
import { Carousel } from 'antd';

const CustomCarousel = (props) => {
  const { arrows = true, ...restProps } = props;
  return (
    <Carousel arrows={arrows} {...restProps}>
      {props.children}
    </Carousel>
  );
};

export default CustomCarousel;
