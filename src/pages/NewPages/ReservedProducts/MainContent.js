import React, { useState, useEffect, useRef, memo } from 'react';
import { Statistic, Segmented, Result, Skeleton } from 'antd';
import {
  BarsOutlined,
  AppstoreOutlined,
  BarChartOutlined,
} from '@ant-design/icons';
import MainContentSkeleton from './MainContentSkeleton';
import CardsView from './CardsView/CardsView';
import ListView from './ListView/ListView';
import SearchBar from './Searchbar/SearchBar';
import BottomBar from './BottomBar/BottomBar';
import ChartView from './ChartView/ChartView';
import { useResults } from '../../../context/ResultsContext';
import { useFilters } from '../../../context/FiltersContext';

const MainContent = ({ showDrawer, showEditModal }) => {
  const [viewMode, setViewMode] = useState('Kanban');
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const { results, loading, setLoading, size, loadingSize, setLoadingSize } =
    useResults();
  const { callWithFilters } = useFilters();

  console.log('MainContent component has been rendered');

  // useEffect(() => {
  //   console.log('results ha cambiado');
  //   window.scrollTo(0, 0);
  //   setLoading(true);
  //   console.log('simulando carga de datos');

  //   // Llama a callWithFilters para obtener los productos filtrados
  //   callWithFilters()
  //     .then(() => {
  //       setProducts(results);
  //       setLoading(false);
  //     })
  //     .catch((error) => {
  //       console.error('Error al obtener los productos:', error);
  //       setLoading(false);
  //     });
  // }, []);

  // useEffect(() => {
  //   // console.log('results ha detectado un cambio : ', results?.products.length);
  //   if (results.products?.length > 0) {
  //     console.log('results ha cambiado');
  //     setProducts(results.products);
  //     console.log('setloading false');
  //     setLoading(false);
  //   }
  // }, [results]);

  // useEffect(() => {
  //   console.log(123);
  //   window.scrollTo(0, 0);
  //   callWithFilters();
  //   setLoading(false);
  // }, []);

  useEffect(() => {
    console.log('loading ha cambiado: ', loading);
  }, [loading]);

  useEffect(() => {
    console.log(1);
    if (size) {
      setLoadingSize(false);
      console.log('loadingSize ha cambiado: ', loadingSize);
      setError(null);
    } else {
      console.log('Error al obtener los productos');
      setLoadingSize(false);
    }
  }, [size]);

  useEffect(() => {
    console.log('size ha cambiado: ', size);
  }, [size]);

  useEffect(() => {
    // callWithFilters();
    if (results) {
      if (results.length > 0) {
        console.log('results ha cambiado desde el Main component: ', results);
        setProducts(results);
        setLoading(false);
        setError(null);
      } else {
        console.log('No se han encontrado resultados');
        setError('No se han encontrado resultados');
        setLoading(false);
      }
    } else {
      console.log('Error al obtener los productos');
      setLoading(false);
    }
  }, [results]);

  useEffect(() => {
    callWithFilters(undefined, setLoading);
    console.log('results: ', results);
    console.log(123);
  }, []);

  const isChartView = viewMode === 'Chart';

  return (
    <div style={{ position: 'relative' }}>
      {/* 'hola' <br />
      {typeof products}
      <br />
      {JSON.stringify(products)}
      <br /> */}
      <div
        style={{
          position: 'sticky',
          top: 64,
          zIndex: 20,
          padding: '16px',
        }}
      >
        <SearchBar />
      </div>
      {loading && !isChartView ? (
        <MainContentSkeleton />
      ) : (
        <div>
          <div
            style={{
              padding: 16,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {loadingSize ? (
              <Skeleton.Input active />
            ) : (
              <Statistic title="Productos totales" value={size} />
            )}

            <Segmented
              options={[
                {
                  label: 'Tarjetas',
                  value: 'Kanban',
                  icon: <AppstoreOutlined />,
                },
                { label: 'Lista', value: 'List', icon: <BarsOutlined /> },
                {
                  label: 'Gr\u00e1fico',
                  value: 'Chart',
                  icon: <BarChartOutlined />,
                },
              ]}
              onChange={setViewMode}
            />
          </div>
          {isChartView ? (
            <div style={{ padding: 16 }}>
              <ChartView />
            </div>
          ) : error ? (
            <div>
              {' '}
              <Result
                status="404"
                title={error}
                // extra={<Button type="primary">Back Home</Button>}
              />
            </div>
          ) : viewMode === 'Kanban' ? (
            <CardsView
              visibleProducts={products}
              showDrawer={showDrawer}
              showEditModal={showEditModal}
            />
          ) : (
            <ListView
              dataSource={products}
              showEditModal={showEditModal}
              showDrawer={showDrawer}
            />
          )}
        </div>
      )}
      <div
        style={{
          position: 'sticky',
          bottom: 0,
          zIndex: 20,
          padding: '16px',
        }}
      >
        <BottomBar />
      </div>
    </div>
  );
};

export default memo(MainContent);
