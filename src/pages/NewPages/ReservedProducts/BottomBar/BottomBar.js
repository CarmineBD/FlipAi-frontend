import React from 'react';
import { Pagination, Card } from 'antd';
import './BottomBar.css';
import { useFilters } from '../../../../context/FiltersContext';

const BottomBar = ({ currentPage, totalPages, onPageChange }) => {
  const { filters, updateFilters } = useFilters();

  return (
    <Card
      bordered={false}
      style={{
        zIndex: 100,
        width: 'fit-content',
        margin: 'auto',
        background: 'rgba(120, 120, 120, 0.7)',

        backdropFilter: 'blur(10px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        // padding: '16px',
      }}
    >
      <Pagination
        showSizeChanger
        defaultCurrent={filters.page}
        defaultPageSize={50}
        total={500}
        size="small"
        responsive
        pageSizeOptions={[50, 100]}
        onChange={(page, pageSize) => {
          updateFilters('size', pageSize);
          updateFilters('page', page, true);
        }}
      />
    </Card>
  );
};

export default BottomBar;
