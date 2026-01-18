import React, { useState, useEffect, useRef } from 'react';
import { Statistic, Segmented, Table, Carousel, Image, Skeleton } from 'antd';
import { BarsOutlined, AppstoreOutlined } from '@ant-design/icons';
import CardComponent from './ReservedProducts/Card/CardComponent';
import SkeletonCard from './ReservedProducts/SkeletonCard';
import mockedProducts from './ReservedProducts/mockedProducts.json';
import MainContentSkeleton from './ReservedProducts/MainContentSkeleton';

function transformImagesToArray(data) {
  if (data.images && typeof data.images === 'string') {
    try {
      data.images = JSON.parse(data.images);
    } catch (error) {
      console.error("Error al transformar 'images' a un array:", error);
    }
  }
  return data;
}

const MainContent = () => {
  const [viewMode, setViewMode] = useState('Kanban');
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [loadingMore, setLoadingMore] = useState(false);
  const observerRef = useRef(null);
  const observer = useRef(null);

  useEffect(() => {
    // Simula la carga de datos con un setTimeout
    setTimeout(() => {
      const data = mockedProducts.results.map((product) => ({
        key: product.id,
        images: transformImagesToArray(product).images,
        title: product.title,
        description: product.description,
        price: product.price,
      }));
      setDataSource(data);
      setVisibleProducts(data.slice(0, 50));
      setLoading(false);
    }, 2000);
  }, []);

  useEffect(() => {
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loadingMore) {
        loadMoreProducts();
      }
    });

    if (observerRef.current) {
      observer.current.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.current.unobserve(observerRef.current);
      }
    };
  }, [visibleProducts, loadingMore]);

  const loadMoreProducts = () => {
    setLoadingMore(true);
    if (observerRef.current) {
      observer.current.unobserve(observerRef.current);
    }
    setTimeout(() => {
      setVisibleProducts((prevProducts) => [
        ...prevProducts,
        ...dataSource.slice(0, 12), // Agregar más tarjetas mockeadas
      ]);
      setLoadingMore(false);
      if (observerRef.current) {
        observer.current.observe(observerRef.current);
      }
    }, 1000);
  };

  useEffect(() => {
    // Vuelve al inicio de la página cada vez que se recarga
    window.scrollTo(0, 0);
  }, []);

  const columns = [
    {
      title: 'Imágenes',
      dataIndex: 'images',
      key: 'images',
      render: (imageUrls) => (
        <Carousel
          arrows
          draggable
          style={{
            height: '240px',
            overflow: 'hidden',
            width: '240px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {imageUrls.map((src, index) => (
            <div
              key={index}
              style={{ display: 'flex', justifyContent: 'center' }}
            >
              <Image
                preview={false}
                src={src}
                alt={`Imagen ${index + 1}`}
                style={{
                  width: '240px',
                  height: '240px',
                  objectFit: 'cover',
                }}
              />
            </div>
          ))}
        </Carousel>
      ),
    },
    {
      title: 'Título',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Descripción',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Precio',
      dataIndex: 'price',
      key: 'price',
    },
  ];

  return (
    <>
      {loading ? (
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
            {loading ? (
              <Skeleton.Input style={{ width: 100, height: 64 }} active />
            ) : (
              <Statistic
                title="Productos totales"
                value={mockedProducts.totalResults}
              />
            )}

            <Segmented
              options={[
                {
                  label: 'Tarjetas',
                  value: 'Kanban',
                  icon: <AppstoreOutlined />,
                },
                { label: 'Lista', value: 'List', icon: <BarsOutlined /> },
              ]}
              onChange={setViewMode}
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
            {loading ? (
              Array.from({ length: 12 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))
            ) : viewMode === 'Kanban' ? (
              <>
                {visibleProducts.map((product) => (
                  <CardComponent
                    key={product.id}
                    id={product.id}
                    title={product.title}
                    description={product.description}
                    time_to_sell={product.time_to_sell}
                    imageUrls={product.images}
                    price={product.price}
                  />
                ))}
                {loadingMore &&
                  Array.from({ length: 12 }).map((_, index) => (
                    <SkeletonCard key={index} />
                  ))}
              </>
            ) : (
              <Table dataSource={dataSource} columns={columns} />
            )}
          </div>
          <div ref={observerRef} style={{ height: 1 }} />
        </div>
      )}
    </>
  );
};

export default MainContent;
