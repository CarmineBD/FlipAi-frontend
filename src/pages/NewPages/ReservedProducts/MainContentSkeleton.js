import React from 'react';
import { Segmented, Skeleton } from 'antd';
import SkeletonCard from './Card/SkeletonCard';
import { BarsOutlined, AppstoreOutlined } from '@ant-design/icons';

const MainContentSkeleton = () => {
  return (
    <div>
      <div
        style={{
          padding: 16,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: 100,
            height: 64,
          }}
        >
          {/* <Skeleton.Input active size={'small'} /> */}
          <Skeleton.Input active />
        </div>

        <Segmented
          disabled
          options={[
            { label: 'Tarjetas', value: 'Kanban', icon: <AppstoreOutlined /> },
            { label: 'Lista', value: 'List', icon: <BarsOutlined /> },
          ]}
        />
      </div>
      <div
        style={{
          justifyContent: 'center',
          minHeight: 360,
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        {Array.from({ length: 12 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    </div>
  );
};

export default MainContentSkeleton;
