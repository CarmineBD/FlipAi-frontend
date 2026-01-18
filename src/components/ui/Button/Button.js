import React from 'react';
import { Button } from 'antd';
import {
  SearchOutlined,
  UserOutlined,
  LoadingOutlined,
} from '@ant-design/icons';

const AntdButton = ({
  type = 'primary',
  onClick,
  children,
  color,
  variant,
  shape,
  icon,
  disabled,
  ghost,
  href,
  htmlType,
  loading,
  size,
  target,
  block,
  danger,
}) => {
  const getIconComponent = (icon) => {
    switch (icon) {
      case 'search':
        return <SearchOutlined />;
      case 'user':
        return <UserOutlined />;
      case 'loading':
        return <LoadingOutlined />;
      default:
        return null;
    }
  };

  return (
    <Button
      type={type} // primary, dashed, link, text, default
      onClick={onClick} // function
      color={color} // primary, secondary, danger, ghost, link
      variant={variant} // primary, secondary, danger, ghost, link
      shape={shape} // circle, round
      icon={getIconComponent(icon)}
      disabled={disabled} // boolean
      ghost={ghost} // boolean
      href={href} // string (URL)
      htmlType={htmlType} // string (submit, button, reset)
      loading={loading} // boolean or { delay: number }
      size={size} // large, middle, small
      target={target} // string (_blank, _self, _parent, _top)
      block={block} // boolean
      danger={danger} // boolean
    >
      {children}
    </Button>
  );
};

export default AntdButton;
