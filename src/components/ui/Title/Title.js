import React from 'react';
import { Typography } from 'antd';

const { Title } = Typography;

const AntdTitle = ({
  level = 1,
  type,
  disabled,
  mark,
  code,
  keyboard,
  underline,
  strong,
  italic,
  children,
}) => {
  return (
    <Title
      level={level}
      type={type}
      disabled={disabled}
      mark={mark}
      code={code}
      keyboard={keyboard}
      underline={underline}
      strong={strong}
      italic={italic}
    >
      {children}
    </Title>
  );
};

export default AntdTitle;
