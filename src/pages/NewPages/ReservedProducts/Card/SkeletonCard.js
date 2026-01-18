import React from 'react';
import { Card, Typography, Skeleton } from 'antd';

const { Text } = Typography;
const { Meta } = Card;

const CardComponent = ({ id, description }) => {
  const actions = [
    <Skeleton.Avatar active size="small" />,
    <Skeleton.Avatar active size="small" />,
    <Skeleton.Avatar active size="small" />,
  ];

  return (
    <>
      <Card
        borderless="true"
        style={{
          width: 240,
          height: 'auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
        actions={actions}
        cover={
          <Skeleton.Image
            active
            style={{
              height: '240px',
              overflow: 'hidden',
              width: '240px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          ></Skeleton.Image>
        }
      >
        <Meta
          title={<Skeleton active style={{ width: '100%', height: 50 }} />}
        />

        <Text
          style={{
            marginTop: 16,
            height: 50,
          }}
        >
          {description}
        </Text>
      </Card>
    </>
  );
};

export default CardComponent;
