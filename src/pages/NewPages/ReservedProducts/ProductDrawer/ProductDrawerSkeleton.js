import React from 'react';
import { Card, Typography, Skeleton } from 'antd';

const { Text } = Typography;
const { Meta } = Card;

const ProductDrawerSkeleton = ({ id, description }) => {
  const actions = [
    <Skeleton.Avatar active size="small" />,
    <Skeleton.Avatar active size="small" />,
    <Skeleton.Avatar active size="small" />,
  ];

  return (
    <>
      <Skeleton.Image
        active={true}
        style={{
          height: '488px',
          overflow: 'hidden',
          width: '488px',
          display: 'flex',
          justifyContent: 'center',
          marginBottom: 8,
        }}
      />

      <div>
        <Skeleton.Input
          active={true}
          style={{
            height: '22px',
            width: '250px',
            margin: '16px 12px',
          }}
        />
      </div>
      <div>
        <Skeleton.Input
          active={true}
          style={{
            height: '22px',
            width: '250px',
            margin: '16px 12px',
          }}
        />
      </div>
      <div>
        <Skeleton.Input
          active={true}
          style={{
            height: '22px',
            width: '250px',
            margin: '16px 12px',
          }}
        />
      </div>
      <div>
        <Skeleton.Input
          active={true}
          style={{
            height: '22px',
            width: '250px',
            margin: '16px 12px',
          }}
        />
      </div>
    </>
  );
};

export default ProductDrawerSkeleton;
