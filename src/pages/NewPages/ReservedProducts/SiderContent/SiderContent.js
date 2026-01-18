import React, { useState, memo, useRef, useEffect } from 'react';
import {
  Select,
  Slider,
  Typography,
  DatePicker,
  Collapse,
  Tooltip,
  Badge,
  Segmented,
  Button,
} from 'antd';
import { useFilters } from '../../../../context/FiltersContext';
import './SiderContent.css';
const { Text } = Typography;
const { RangePicker } = DatePicker;

const mapToActualValue = (sliderValue) => {
  if (sliderValue <= 25) {
    // 0 a 25  -->  0 a 100
    return (sliderValue / 25) * 100;
  } else if (sliderValue <= 50) {
    // 25 a 50  -->  100 a 1000
    return 100 + ((sliderValue - 25) / 25) * (1000 - 100);
  } else if (sliderValue <= 75) {
    // 50 a 75  -->  1000 a 5000
    return 1000 + ((sliderValue - 50) / 25) * (5000 - 1000);
  } else {
    // 75 a 100  -->  5000 a 20000
    return 5000 + ((sliderValue - 75) / 25) * (20000 - 5000);
  }
};

// (Opcional) Función inversa para mapear un valor real a la posición del slider
const mapToSliderValue = (actualValue) => {
  if (actualValue <= 100) {
    return (actualValue / 100) * 25;
  } else if (actualValue <= 1000) {
    return 25 + ((actualValue - 100) / (1000 - 100)) * 25;
  } else if (actualValue <= 5000) {
    return 50 + ((actualValue - 1000) / (5000 - 1000)) * 25;
  } else {
    return 75 + ((actualValue - 5000) / (20000 - 5000)) * 25;
  }
};

const distanceValues = {
  1: 1,
  2: 5,
  3: 10,
  4: 30,
  5: 50,
  6: 100,
  7: 200,
  8: 'Ilimitado',
};

const timeMarks = {
  0: '1 minuto',
  1: '5 minutos',
  2: '15 minutos',
  3: '30 minutos',
  4: '1 hora',
  5: '2 horas',
  6: '6 horas',
  7: '12 horas',
  8: '1 día',
  9: '2 días',
  10: '3 días',
  11: '4 días',
  12: '5 días',
  13: '6 días',
  14: '7 días',
  15: 'Ilimitado',
};

const timeToTimestamp = {
  0: 60000, // 1 minuto
  1: 300000, // 5 minutos
  2: 900000, // 15 minutos
  3: 1800000, // 30 minutos
  4: 3600000, // 1 hora
  5: 7200000, // 2 horas
  6: 21600000, // 6 horas
  7: 43200000, // 12 horas
  8: 86400000, // 1 día
  9: 172800000, // 2 días
  10: 259200000, // 3 días
  11: 345600000, // 4 días
  12: 432000000, // 5 días
  13: 518400000, // 6 días
  14: 604800000, // 7 días
  15: null, // Ilimitado
};

const marks = {
  0: '0',
  5000: '5K',
  10000: '10K',
  15000: '15K',
  20000: '20K',
};

const countActiveFilters = (filters, type) => {
  let count = 0;
  if (type === 'basic') {
    if (filters.categories && filters.categories.length > 0) count++;
    if (filters.price_range) count++;
    if (filters.states && filters.states.length > 0) count++;
    if (filters.article_status && filters.article_status.length > 0) count++;
    if (filters.time_to_be_reserved) count++;
    if (filters.distance_in_km) count++;
    if (filters.allows_shipping) count++;
    if (filters.reserved_since) count++;
  } else if (type === 'custom') {
    if (filters.sub_category) count++;
    if (filters.brand) count++;
    if (filters.product_type) count++;
    if (filters.model) count++;
    if (filters.color) count++;
    if (filters.tags && filters.tags.length > 0) count++;
    if (filters.specs && filters.specs.length > 0) count++;
    if (filters.defects && filters.defects.length > 0) count++;
    if (filters.extras && filters.extras.length > 0) count++;
    if (filters.real_state) count++;
    if (filters.manual_confirmed) count++;
  } else if (type === 'advanced') {
    if (filters.brand) count++;
    if (filters.model) count++;
    if (filters.w_sub_category) count++;
    if (filters.w_sub_sub_category) count++;
    if (filters.views) count++;
    if (filters.favorites) count++;
    if (filters.postal_codes && filters.postal_codes.length > 0) count++;
    if (filters.date_range && filters.date_range.length > 0) count++;
  }
  return count;
};

const categories = [
  { value: '100', label: 'Coches' },
  { value: '200', label: 'Inmobiliaria' },
  { value: '12461', label: 'Niños y Bebés' },
  { value: '12463', label: 'Cine, Libros y Música' },
  { value: '12465', label: 'Moda y Accesorios' },
  { value: '12467', label: 'Hogar y Jardín' },
  { value: '12485', label: 'Otros' },
  { value: '12545', label: 'TV, Audio y Foto' },
  { value: '12579', label: 'Deporte y ocio' },
  { value: '12800', label: 'Motor y Accesorios' },
  { value: '12900', label: 'Consolas y Videojuegos' },
  { value: '13100', label: 'Electrodomésticos' },
  { value: '13200', label: 'Servicios' },
  { value: '14000', label: 'Motos' },
  { value: '15000', label: 'Informática y Electrónica' },
  { value: '16000', label: 'Móviles y Telefonía' },
  { value: '17000', label: 'Bicicletas' },
  { value: '18000', label: 'Coleccionismo' },
  { value: '19000', label: 'Construcción y Reformas' },
  { value: '20000', label: 'Industria y Agricultura' },
  { value: '21000', label: 'Empleo' },
  { value: '24200', label: 'Tecnología y electrónica' },
];

const staesOptions = [
  { value: 'sin abrir', label: 'Sin abrir' },
  { value: 'nuevo', label: 'Nuevo' },
  { value: 'como nuevo', label: 'Como nuevo' },
  { value: 'en buen estado', label: 'En buen estado' },
  { value: 'en condiciones aceptables', label: 'En condiciones aceptables' },
  { value: 'lo ha dado todo', label: 'Lo ha dado todo' },
];

const realStates = [
  { value: 'precintado', label: 'Excellent' },
  { value: 'desprecintado', label: 'Good' },
  { value: 'bien cuidado', label: 'Fair' },
  { value: 'con marcas de uso', label: 'Poor' },
  { value: 'con defectos', label: 'Poor' },
  { value: 'para reparar', label: 'Poor' },
  // Yo aquí añadiría uno nuevo, que sería "bueno"???
];

const manualConfirmedOptions = [
  { value: 'sin chequear', label: 'Yes' },
  { value: 'chequeado', label: 'No' },
  { value: 'chequeado', label: 'No' },
  { value: 'a medias', label: 'No' },
  { value: 'ambiguo', label: 'No' },
  { value: 'irrelevante', label: 'No' },
  { value: 'des reservado', label: 'No' },
  { value: 'mucho tiempo reservado', label: 'No' },
  { value: 'borrado', label: 'No' },
];

const articleStatuses = [
  { value: 'available', label: 'Available' },
  { value: 'sold', label: 'Sold' },
  { value: 'reserved', label: 'Reserved' },
];

const SubCategoryOptions = [
  { value: 'sub_category1', label: 'sub_category1' },
  { value: 'sub_category2', label: 'sub_category2' },
  { value: 'sub_category3', label: 'sub_category3' },
];

const BrandOptions = [
  { value: 'brand1', label: 'brand1' },
  { value: 'brand2', label: 'brand2' },
  { value: 'brand3', label: 'brand3' },
];

const productTypeOptions = [
  { value: 'product_type1', label: 'product_type1' },
  { value: 'product_type2', label: 'product_type2' },
  { value: 'product_type3', label: 'product_type3' },
];

const ModelOptions = [
  { value: 'model1', label: 'model1' },
  { value: 'model2', label: 'model2' },
  { value: 'model3', label: 'model3' },
];

const ColorOptions = [
  { value: 'color1', label: 'color1' },
  { value: 'color2', label: 'color2' },
  { value: 'color3', label: 'color3' },
];

const TagsOptions = [
  { value: 'tag1', label: 'tag1' },
  { value: 'tag2', label: 'tag2' },
  { value: 'tag3', label: 'tag3' },
];

const SpecsOptions = [
  { value: 'spec1', label: 'spec1' },
  { value: 'spec2', label: 'spec2' },
  { value: 'spec3', label: 'spec3' },
];

const DefectsOptions = [
  { value: 'defect1', label: 'defect1' },
  { value: 'defect2', label: 'defect2' },
  { value: 'defect3', label: 'defect3' },
];

const ExtrasOptions = [
  { value: 'extra1', label: 'extra1' },
  { value: 'extra2', label: 'extra2' },
  { value: 'extra3', label: 'extra3' },
];

const RealStateOptions = [
  { value: 'real_state1', label: 'Precintado' },
  { value: 'real_state2', label: 'Desprecintado' },
  { value: 'real_state3', label: 'Bien cuidado' },
  { value: 'real_state4', label: 'Con marcas de uso' },
  { value: 'real_state5', label: 'Con defectos' },
  { value: 'real_state6', label: 'Para reparar' },
];

const ManualConfirmedOptions = [
  { value: 'a medias', label: 'A medias' },
  { value: 'sin chequear', label: 'Sin chequear' },
  { value: 'ambiguo', label: 'Ambiguo' },
  { value: 'irrelevante', label: 'Irrelevante' },
  { value: 'des reservado', label: 'Des-reservado?' },
  { value: 'mucho tiempo reservado', label: 'Mucho tiempo reservado?' },
  { value: 'borrado', label: 'Borrado?' },
];

const wallapop_brandOptions = [
  {
    value: 'wallapop_brand1',
    label: 'wallapop_brand1',
  },
  {
    value: 'wallapop_brand2',
    label: 'wallapop_brand2',
  },
  {
    value: 'wallapop_brand3',
    label: 'wallapop_brand3',
  },
];

const wallapop_modelOptions = [
  {
    value: 'wallapop_model1',
    label: 'wallapop_model1',
  },
  {
    value: 'wallapop_model2',
    label: 'wallapop_model2',
  },
  {
    value: 'wallapop_model3',
    label: 'wallapop_model3',
  },
];

const wallapop_sub_categoryOptions = [
  {
    value: 'wallapop_sub_category1',
    label: 'wallapop_sub_category1',
  },
  {
    value: 'wallapop_sub_category2',
    label: 'wallapop_sub_category2',
  },
  {
    value: 'wallapop_sub_category3',
    label: 'wallapop_sub_category3',
  },
];

const wallapop_sub_sub_categoryOptions = [
  {
    value: 'wallapop_sub_sub_category1',
    label: 'wallapop_sub_sub_category1',
  },
  {
    value: 'wallapop_sub_sub_category2',
    label: 'wallapop_sub_sub_category2',
  },
  {
    value: 'wallapop_sub_sub_category3',
    label: 'wallapop_sub_sub_category3',
  },
];

const postal_codeOptions = [
  { value: 'postal_code1', label: 'postal_code1' },
  { value: 'postal_code2', label: 'postal_code2' },
  { value: 'postal_code3', label: 'postal_code3' },
];

const SiderContent = memo(({ collapsed }) => {
  const [sliderValue, setSliderValue] = useState([0, 35.5]);
  const { filters, updateFilters, callWithFilters } = useFilters();
  const [selectedTime, setSelectedTime] = useState(15); // Valor inicial en "Ilimitado"
  const [showAppyButton, setShowAppyButton] = useState('false'); // Valor inicial en "Ilimitado"

  useEffect(() => {
    setShowAppyButton(true);
  }, [filters]);

  if (collapsed) {
    return null;
  }

  const inverseCustomScale = (value) => {
    if (value <= 30) return value / 0.6; // Inverse scale 0-30 to 0-50
    if (value <= 75) return 50 + (value - 30) / 0.1; // Inverse scale 30-75 to 50-500
    if (value <= 100) return 500 + (value - 75) / 0.005; // Inverse scale 75-100 to 500-5000
    return 5000 + (value - 100) / 0.0005; // Inverse scale 100-105 to 5000-10000
  };

  // constantes de opciones de campos

  return (
    <>
      <div
        style={{
          position: 'relative',
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Contenedor con scroll */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            paddingBottom: '200px',
          }}
        >
          <Collapse
            defaultActiveKey={['1']}
            // bordered={false}
            collapsible="header"
            size="large"
            ghost
            items={[
              {
                key: '1',
                // label: `Filtros básicos (${countActiveFilters(filters, 'basic')})`,
                label: (
                  <span>
                    Filtros básicos
                    <Badge
                      showZero={false}
                      count={countActiveFilters(filters, 'basic')}
                      color="#1677ff"
                    >
                      <span className="pe-3"></span>
                    </Badge>
                  </span>
                ),
                children: (
                  <div className="filters-container">
                    {/* Publicaco hace */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.reserved_since}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'reserved_since'}>
                          <Text strong>Publicado desde hace:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Segmented
                          defaultValue={null}
                          options={[
                            {
                              label: <Tooltip title={'1 día'}>1d</Tooltip>,
                              value: 86400,
                            },
                            {
                              label: <Tooltip title={'1 semana'}>1s</Tooltip>,
                              value: 604800,
                            },
                            {
                              label: <Tooltip title={'1 mes'}>1m</Tooltip>,
                              value: 2592000,
                            },
                            {
                              label: <Tooltip title={'6 meses'}>6m</Tooltip>,
                              value: 15552000,
                            },
                            {
                              label: <Tooltip title={'1 año'}>1a</Tooltip>,
                              value: 31536000,
                            },
                            {
                              label: (
                                <Tooltip title={'Sin límites'}>
                                  Sin límites
                                </Tooltip>
                              ),
                              value: null,
                            },
                          ]}
                          onChange={(value) => {
                            updateFilters('reserved_since', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* Categoría */}
                    <div className="filter">
                      <div className="filter-label">
                        <Tooltip title={'category'}>
                          {/* OPCIÓN 2 DEL BADGE */}
                          {/* {filters.categories?.length > 0 && (
                        <Badge
                          color={'blue'}
                          text={' '}
                          dot={filters.categories}
                          showZero={false}
                        />
                      )} */}

                          <Badge
                            color={'blue'}
                            dot={filters.categories}
                            offset={[-12, -5]}
                          >
                            {' '}
                          </Badge>
                          <Text
                            className="filter-label"
                            color={filters.categories ? '#1677FF' : 'primary'}
                            strong
                          >
                            Categoría:
                          </Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          mode="multiple"
                          placeholder="Una o varias categorías"
                          options={categories}
                          getPopupContainer={(trigger) => trigger.parentNode}
                          onChange={(value) => {
                            updateFilters('categories', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* Estado del producto */}
                    <div className="filter">
                      <div className="filter-label">
                        <Tooltip title={'state'}>
                          <Badge
                            color={'blue'}
                            dot={filters.states}
                            offset={[-12, -5]}
                          >
                            {' '}
                          </Badge>
                          <Text strong>Estado del producto:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          mode="multiple"
                          placeholder="Selecciona uno o varios estados"
                          options={staesOptions}
                          onChange={(value) => {
                            updateFilters('states', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* Estado de la publicación */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.article_status}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'article_status'}>
                          <Text strong>Estado de la publicación:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          mode="multiple"
                          placeholder="Selecciona uno o varios estados"
                          options={articleStatuses}
                          onChange={(value) => {
                            updateFilters('article_status', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* Rango de Precio */}
                    <div className="filter">
                      <div className="filter-label">
                        <Tooltip title={'price'}>
                          <Badge
                            color={'blue'}
                            dot={filters.price_range}
                            offset={[-12, -5]}
                          >
                            {' '}
                          </Badge>
                          <Text strong>Price Range: </Text>
                        </Tooltip>
                        <Text type={'secondary'}>
                          {filters.price_range?.min
                            ? filters.price_range.min
                            : '0'}
                        </Text>
                        <Text type={'secondary'}> - </Text>
                        <Text type={'secondary'}>
                          {filters.price_range?.max
                            ? filters.price_range.max
                            : 'ilimitado'}
                        </Text>
                      </div>
                      <div className="filter-field">
                        <Slider
                          range
                          min={0}
                          max={105}
                          step={0.1}
                          defaultValue={[0, 105]}
                          onChangeComplete={(value) => {
                            const [min, max] = value.map((v) =>
                              Math.round(inverseCustomScale(v))
                            );
                            setSliderValue({ min, max });
                            const priceRange = {};
                            if (min !== 0) priceRange.min = min;
                            if (max !== 15000) priceRange.max = max;

                            updateFilters(
                              'price_range',
                              Object.keys(priceRange).length
                                ? priceRange
                                : null,
                              false
                            );
                          }}
                          tooltip={{
                            formatter: (value) => {
                              const originalValue =
                                inverseCustomScale(value).toFixed(0);
                              return originalValue >= 10000
                                ? 'ilimitado'
                                : originalValue;
                            },
                          }}
                        />
                      </div>
                    </div>

                    {/* Tiempo reservarse */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.time_to_be_reserved}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'time_to_be_reserved'}>
                          <Text strong>Tiempo reservarse: </Text>
                        </Tooltip>
                        <Text type={'secondary'}>
                          {selectedTime === 15
                            ? 'Ilimitado'
                            : `en menos de ${timeMarks[selectedTime]}`}
                        </Text>
                      </div>
                      <div className="filter-field">
                        <Slider
                          min={0}
                          max={15}
                          defaultValue={16}
                          onChangeComplete={(value) => {
                            const timestamp =
                              value === 15 ? null : timeToTimestamp[value];
                            setSelectedTime(value); // Actualiza el valor en el estado
                            updateFilters(
                              'time_to_be_reserved',
                              timestamp,
                              false
                            ); // Asumiendo que tienes esta función
                          }}
                          tooltip={{
                            formatter: (value) =>
                              timeMarks[value] === 'Ilimitado'
                                ? 'Ilimitado'
                                : `${timeMarks[value]}`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Distancia */}
                    <div className="filter">
                      <div className="filter-label">
                        <Tooltip title={'distance_in_km'}>
                          <Badge
                            color={'blue'}
                            dot={filters.distance_in_km}
                            offset={[-12, -5]}
                          >
                            {' '}
                          </Badge>
                          <Text strong>Distancia: </Text>
                        </Tooltip>
                        <Text>
                          {filters.distance_in_km
                            ? 'En menos de ' + filters.distance_in_km + ' km'
                            : 'Ilimitado'}
                        </Text>
                      </div>
                      <div className="filter-field">
                        <Slider
                          min={1}
                          max={8}
                          defaultValue={8}
                          onChangeComplete={(value) => {
                            updateFilters(
                              'distance_in_km',
                              value === 8 ? null : distanceValues[value],
                              false
                            );
                          }}
                          tooltip={{
                            formatter: (value) =>
                              distanceValues[value] === 'Ilimitado'
                                ? 'Ilimitado'
                                : `${distanceValues[value]}km`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Permite envíos */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.allows_shipping}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'allows_shipping'}>
                          <Text strong>Permite envíos:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          placeholder="Selecciona una opción"
                          allowClear
                          options={[
                            { value: 'true', label: 'Solo envíos' },
                            { value: 'false', label: 'Solo sin envíos' },
                          ]}
                          onChange={(value) => {
                            updateFilters('allows_shipping', value, false);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                key: '2',
                label: (
                  <span>
                    Filtros custom
                    <Badge
                      showZero={false}
                      count={countActiveFilters(filters, 'custom')}
                      color="#1677ff"
                    >
                      <span className="pe-3"></span>
                    </Badge>
                  </span>
                ),
                children: (
                  <div className="filters-container">
                    {/* sub_category */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.sub_category}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'sub_category'}>
                          <Text strong>Sub categoría:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          onChange={(value) => {
                            updateFilters('sub_category', value, false);
                          }}
                          allowClear
                          placeholder="Selecciona una sub-categoría"
                          options={SubCategoryOptions}
                        />
                      </div>
                    </div>

                    {/* brand */}
                    <div className="filter">
                      <div className="filter-field">
                        <Badge
                          color={'blue'}
                          dot={filters.brand}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'brand'}>
                          <Text strong>Marca:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          allowClear
                          placeholder="Selecciona una marca"
                          options={BrandOptions}
                          onChange={(value) => {
                            updateFilters('brand', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* product_type */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.product_type}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'product_type'}>
                          <Text strong>Tipo de producto:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          allowClear
                          placeholder="Selecciona un tipo de producto"
                          options={productTypeOptions}
                          onChange={(value) => {
                            updateFilters('product_type', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* model */}
                    <div className="filter">
                      <div className="filter-label">
                        <Tooltip title={'model'}>
                          <Badge
                            color={'blue'}
                            dot={filters.model}
                            offset={[-12, -5]}
                          >
                            {' '}
                          </Badge>
                          <Text strong>Modelo:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          allowClear
                          placeholder="Selecciona un modelo"
                          options={ModelOptions}
                          onChange={(value) => {
                            updateFilters('model', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* color */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.color}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'color'}>
                          <Text strong>Color:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          allowClear
                          placeholder="Selecciona un color"
                          options={ColorOptions}
                          onChange={(value) => {
                            updateFilters('color', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* tags */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.tags && filters.tags.length > 0}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'tags'}>
                          <Text strong>Etiquetas:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          mode="multiple"
                          placeholder="Selecciona una o varias etiquetas"
                          options={TagsOptions}
                          getPopupContainer={(trigger) => trigger.parentNode}
                          onChange={(value) => {
                            updateFilters('tags', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* specs */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.specs && filters.specs.length > 0}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'specs'}>
                          <Text strong>Especificaciones:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          mode="multiple"
                          placeholder="Selecciona una o varias especificaciones"
                          options={SpecsOptions}
                          getPopupContainer={(trigger) => trigger.parentNode}
                          onChange={(value) => {
                            updateFilters('specs', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* defects */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.defects && filters.defects.length > 0}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'defects'}>
                          <Text strong>Defectos:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          mode="multiple"
                          placeholder="Selecciona uno o varios defectos"
                          options={DefectsOptions}
                          getPopupContainer={(trigger) => trigger.parentNode}
                          onChange={(value) => {
                            updateFilters('defects', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* extras */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.extras && filters.extras.length > 0}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'extras'}>
                          <Text strong>Extras:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          mode="multiple"
                          placeholder="Selecciona uno o varios extras"
                          options={ExtrasOptions}
                          getPopupContainer={(trigger) => trigger.parentNode}
                          onChange={(value) => {
                            updateFilters('extras', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* real_state */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.real_state}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'real_state'}>
                          <Text strong>Estado real del producto:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          allowClear
                          placeholder="Selecciona un Estado real del producto"
                          options={RealStateOptions}
                          onChange={(value) => {
                            updateFilters('real_state', value, false);
                          }}
                        />
                      </div>
                    </div>

                    {/* manual_confirmed */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.manual_confirmed}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'manual_confirmed'}>
                          <Text strong>Estado de confirmación manual:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          allowClear
                          placeholder="Selecciona un Estado de confirmación manual"
                          options={ManualConfirmedOptions}
                          onChange={(value) => {
                            updateFilters('manual_confirmed', value, false);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                key: '3',

                label: (
                  <span className="pe-2">
                    Filtros avanzados
                    <Badge
                      showZero={false}
                      count={countActiveFilters(filters, 'advanced')}
                      color="#1677ff"
                    >
                      <span className="pe-3"></span>
                    </Badge>
                  </span>
                ),
                children: (
                  <div className="filters-container">
                    {/* wallapop_sub_category */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.w_brand}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'w_brand'}>
                          <Text strong>Marca (Wallapop):</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          onChange={(value) => {
                            updateFilters('w_brand', value, false);
                          }}
                          allowClear
                          placeholder="Selecciona una marca"
                          options={wallapop_brandOptions}
                        />
                      </div>
                    </div>

                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.model}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'model'}>
                          <Text strong>Modelo (Wallapop):</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Select
                          onChange={(value) => {
                            updateFilters('model', value, false);
                          }}
                          allowClear
                          placeholder="Selecciona una modelo"
                          options={wallapop_modelOptions}
                        />
                      </div>
                    </div>

                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.w_sub_category}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'w_sub_category'}>
                          <Text strong>Sub-categoría (Wallapop):</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Tooltip
                          title={
                            filters.categories && filters.categories.length > 1
                              ? 'Solo debe haber una categoría seleccionada.'
                              : ''
                          }
                        >
                          <Select
                            onChange={(value) => {
                              updateFilters('w_sub_category', value, false);
                            }}
                            allowClear
                            placeholder="Selecciona una sub-categoría"
                            options={wallapop_sub_categoryOptions}
                            disabled={
                              filters.categories &&
                              filters.categories.length > 1
                                ? 'true'
                                : ''
                            }
                          />
                        </Tooltip>
                      </div>
                    </div>

                    {/* wallapop_sub_sub_category */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.w_sub_sub_category}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'w_sub_sub_category'}>
                          <Text strong>Sub-sub-categoría (Wallapop):</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Tooltip
                          title={
                            filters.categories && filters.categories.length > 1
                              ? 'Solo debe haber una categoría seleccionada.'
                              : ''
                          }
                        >
                          <Select
                            onChange={(value) => {
                              updateFilters('w_sub_sub_category', value, false);
                            }}
                            allowClear
                            placeholder="Selecciona una sub-sub-categoría"
                            options={wallapop_sub_sub_categoryOptions}
                            disabled={
                              filters.categories &&
                              filters.categories.length > 1
                                ? 'true'
                                : ''
                            }
                          />
                        </Tooltip>
                      </div>
                    </div>

                    {/* wallapop_sub_sub_sub_category */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.views}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'views'}>
                          <Text strong>Visitas: </Text>
                        </Tooltip>
                        <Text>
                          {filters.views
                            ? 'menos de ' + filters.views
                            : 'ilimitado'}
                        </Text>
                      </div>
                      <div className="filter-field">
                        <Slider
                          defaultValue={5000}
                          min={0}
                          max={5000}
                          step={50}
                          onChangeComplete={(value) => {
                            updateFilters(
                              'views',
                              value === 5000 ? null : value,
                              false
                            );
                          }}
                        />
                      </div>
                    </div>

                    {/* wallapop_sub_sub_sub_sub_category */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={filters.favorites}
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'favorites'}>
                          <Text strong>Favoritos: </Text>
                        </Tooltip>
                        <Text>
                          {filters.favorites
                            ? 'menos de ' + filters.favorites
                            : 'ilimitado'}
                        </Text>
                      </div>
                      <div className="filter-field">
                        <Slider
                          min={0}
                          max={100}
                          defaultValue={100}
                          onChangeComplete={(value) => {
                            updateFilters(
                              'favorites',
                              value === 100 ? null : value,
                              false
                            );
                          }}
                        />
                      </div>
                    </div>

                    {/* postal_code */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={
                            filters.postal_codes &&
                            filters.postal_codes.length > 0
                          }
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'postal_code'}>
                          <Text strong>Códigos postales:</Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Tooltip
                          title={
                            filters.distance
                              ? 'Debes desmarcar el campo de "Distancia" para poder seleccionar códigos postales.'
                              : ''
                          }
                        >
                          <Select
                            disabled={filters.distance ? 'true' : ''}
                            mode="tags"
                            allowClear
                            placeholder="Tecleea uno o varios códigos postales"
                            getPopupContainer={(trigger) => trigger.parentNode}
                            onChange={(value) => {
                              updateFilters('postal_codes', value, false);
                            }}
                          />
                        </Tooltip>
                      </div>
                    </div>

                    {/* Rango de fechas */}
                    <div className="filter">
                      <div className="filter-label">
                        <Badge
                          color={'blue'}
                          dot={
                            filters.date_range && filters.date_range.length > 0
                          }
                          offset={[-12, -5]}
                        >
                          {' '}
                        </Badge>
                        <Tooltip title={'date_range'}>
                          <Text strong>Rango de fechas: </Text>
                        </Tooltip>
                      </div>
                      <div className="filter-field">
                        <Tooltip
                          title={
                            filters.reserved_since
                              ? 'Solo se puede seleccionar un rango de fechas si no se ha seleccionado un rango de tiempo de publicación.'
                              : ''
                          }
                        >
                          <RangePicker
                            disabled={filters.reserved_since ? 'true' : ''}
                            style={{ width: '100%', marginTop: 8 }}
                            // onChange={(dates) => setDateRange(dates)}
                            onChange={(date_range) => {
                              updateFilters('date_range', date_range, false);
                            }}
                          />
                        </Tooltip>
                      </div>
                    </div>
                  </div>
                ),
              },
            ]}
          ></Collapse>
        </div>

        {/* Botón fijo fuera del área de scroll */}
        {showAppyButton && (
          <div
            style={{
              position: 'absolute',
              bottom: '142px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Button
              type="primary"
              onClick={() => {
                setShowAppyButton(false);
                callWithFilters();
              }}
            >
              Aplicar filtros
            </Button>
          </div>
        )}
      </div>
    </>
  );
});

export default SiderContent;
