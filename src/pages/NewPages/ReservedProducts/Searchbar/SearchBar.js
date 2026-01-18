import React, { useState, useEffect } from 'react';
import { Input, Card, Tooltip, Button, Select } from 'antd';
import { SettingOutlined, SearchOutlined } from '@ant-design/icons';
import { useFilters } from '../../../../context/FiltersContext';
import './SearchBar.css';

const SearchBar = () => {
  const { filters, updateFilters } = useFilters();
  const [advancedSearchVisible, setAdvancedSearchVisible] = useState(false);
  const [secondSelectorValue, setSecondSelectorValue] = useState('contains');

  // Estado local para manejar los valores de los inputs sin afectar el contexto inmediatamente
  const [localFilters, setLocalFilters] = useState(filters);

  const toggleAdvancedSearch = () => {
    setAdvancedSearchVisible(!advancedSearchVisible);
    updateFilters('advanced_search', null);
    updateFilters('search', null);
    setLocalFilters({ ...localFilters, advanced_search: null, search: null });
  };

  const handleInputChange = (key, value) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleAdvancedFilterChange = (key, value) => {
    setLocalFilters((prev) => ({
      ...prev,
      advanced_search: { ...prev.advanced_search, [key]: value },
    }));
  };

  const handleSearch = () => {
    if (localFilters.search) {
      updateFilters('search', localFilters.search, true);
    }
    if (localFilters.advanced_search) {
      updateFilters('advanced_search', localFilters.advanced_search, true);
    }
  };

  return (
    <Card
      bordered={false}
      style={{
        zIndex: 100,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        background: 'rgba(120, 120, 120, 0.7)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        {/* Búsqueda básica */}
        <div
          style={{
            width: '100%',
            maxWidth: '720px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          <div>
            <Tooltip title="Búsqueda avanzada">
              <Button
                shape="circle"
                icon={<SettingOutlined />}
                onClick={toggleAdvancedSearch}
                // style={{ marginRight: '10px' }}
                // type="text"
                // size="large"
              />
            </Tooltip>
          </div>

          <div style={{ width: '100%', minWidth: '10rem' }}>
            <Input
              value={localFilters.search}
              placeholder="Search..."
              disabled={advancedSearchVisible}
              onChange={(e) => handleInputChange('search', e.target.value)}
            />
          </div>

          <div>
            <Tooltip title="Ordenar por">
              <Select
                style={{ width: '100%' }}
                value={filters.order_by}
                defaultValue={'reservation_date_desc'}
                // onChange={(value) => handleInputChange('order_by', value)}
                onChange={(value) => {
                  updateFilters('order_by', value, true);
                }}
                options={[
                  {
                    label: 'Precio',
                    options: [
                      { label: 'Más baratos', value: 'price_asc' },
                      { label: 'Más caros', value: 'price_desc' },
                    ],
                  },
                  {
                    label: 'Fecha de reservación',
                    options: [
                      {
                        label: 'Más recientes',
                        value: 'reservation_date_desc',
                      },
                      { label: 'Más antiguos', value: 'reservation_date_asc' },
                    ],
                  },
                  {
                    label: 'Tiempo en venderse',
                    options: [
                      { label: 'Más rápidos', value: 'time_to_sell_asc' },
                      { label: 'Más lentos', value: 'time_to_sell_desc' },
                    ],
                  },
                  {
                    label: 'Distancia',
                    options: [
                      { label: 'Más cerca', value: 'distance_asc' },
                      { label: 'Más lejos', value: 'distance_desc' },
                    ],
                  },
                ]}
              />
            </Tooltip>
          </div>

          <div>
            <Tooltip title=""></Tooltip>
            <Button
              // size="large"
              disabled={
                advancedSearchVisible &&
                !(
                  localFilters.advanced_search?.fields &&
                  // filters.advanced_search?.logicalOperator &&
                  localFilters.advanced_search?.comparasionOperator &&
                  localFilters.advanced_search?.text
                )
              }
              type="primary"
              icon={<SearchOutlined />}
              onClick={handleSearch}
              // onChange={(e) => updateFilters('search', e.target.value)}
            >
              Buscar
            </Button>
          </div>
        </div>

        {/* Búsqueda avanzada */}
        {advancedSearchVisible && (
          <div
            className="expandable-card expanded"
            style={{
              display: 'flex',
              width: '100%',
              maxWidth: '720px',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              paddingTop: '1rem',
            }}
          >
            <Tooltip title="Campo">
              <Select
                value={localFilters.advanced_search?.fields}
                placeholder="Campo"
                style={{ width: '100%' }}
                onChange={(value) =>
                  handleAdvancedFilterChange('fields', value)
                }
                options={[
                  {
                    value: 'titleAndDescription',
                    label: 'Título y descripción',
                  },
                  { value: 'title', label: 'Título' },
                  { value: 'description', label: 'Descripción' },
                ]}
              />
            </Tooltip>

            <Tooltip title="Comparador">
              <Select
                value={localFilters.advanced_search?.comparasionOperator}
                placeholder="Comparador"
                style={{ width: '100%' }}
                onChange={(value) => {
                  setSecondSelectorValue(value);
                  handleAdvancedFilterChange('comparasionOperator', value);
                  handleAdvancedFilterChange('text', null);
                  handleAdvancedFilterChange('logicalOperator', null);
                }}
                options={[
                  { value: 'contains', label: 'Contiene' },
                  { value: 'equals', label: 'Es igual' },
                ]}
              />
            </Tooltip>

            {secondSelectorValue === 'contains' && (
              <Tooltip title="Operador lógico">
                <Select
                  value={localFilters.advanced_search?.logicalOperator}
                  placeholder="O / Y"
                  style={{ width: '100%' }}
                  onChange={(value) =>
                    handleAdvancedFilterChange('logicalOperator', value)
                  }
                  options={[
                    { value: 'OR', label: 'OR' },
                    { value: 'AND', label: 'AND' },
                  ]}
                />
              </Tooltip>
            )}

            <div style={{ width: '100%', minWidth: '10rem' }}>
              {secondSelectorValue === 'equals' ? (
                <Tooltip title="Texto que coincida exactamente">
                  <Input
                    value={localFilters.advanced_search?.text}
                    placeholder="Ingrese texto"
                    onChange={(event) =>
                      handleAdvancedFilterChange('text', event.target.value)
                    }
                  />
                </Tooltip>
              ) : (
                <Tooltip title="Textos que coincidan">
                  <Select
                    value={localFilters.advanced_search?.text}
                    placeholder="Ingrese varios textos"
                    allowClear
                    mode="tags"
                    style={{ width: '100%' }}
                    onChange={(value) =>
                      handleAdvancedFilterChange('text', value)
                    }
                  />
                </Tooltip>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default SearchBar;
