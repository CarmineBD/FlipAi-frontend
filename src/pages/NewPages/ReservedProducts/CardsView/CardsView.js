// CardsView.js
import React from 'react';
import { Spin } from 'antd';
import CardComponent from '../Card/CardComponent';
import SkeletonCard from '../Card/SkeletonCard';

const CardsView = ({
  visibleProducts,
  loadingMore,
  observerRef,
  showDrawer,
  showEditModal,
}) => {
  return (
    <div
      style={{
        justifyContent: 'center',
        minHeight: 360,
        display: 'flex',
        gap: '16px',
        flexWrap: 'wrap',
      }}
    >
      {visibleProducts?.map((product) => (
        <CardComponent
          key={product.id}
          id={product.id}
          title={product.title}
          description={product.description}
          time_to_sell={product.time_to_sell}
          imageUrls={product.images}
          price={product.price}
          showDrawer={showDrawer}
          showEditModal={showEditModal}
          article_url={product.article_url}
          reserved_date={product.reserved_date}
        />
      ))}
      {loadingMore &&
        Array.from({ length: 1 }).map((_, index) => (
          <SkeletonCard key={index} active />
        ))}
    </div>
  );
};

export default CardsView;
