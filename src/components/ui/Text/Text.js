import React from 'react';
import { Typography } from 'antd';

const { Text } = Typography;

const AntdText = ({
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
    <Text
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
    </Text>
  );
};

export default AntdText;
