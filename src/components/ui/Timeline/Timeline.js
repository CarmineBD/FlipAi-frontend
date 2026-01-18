import React from 'react';
import { Timeline } from 'antd';

const CustomTimeline = (props) => {
  return <Timeline {...props}>{props.children}</Timeline>;
};

export default CustomTimeline;
