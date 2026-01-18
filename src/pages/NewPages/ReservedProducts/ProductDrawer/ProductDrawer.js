import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Descriptions,
  Collapse,
  Space,
  Button,
  Image,
  Carousel,
} from 'antd';
import ProductDrawerSkeleton from './ProductDrawerSkeleton';
import EditProductModal from '../EditProductModal/EditProductModal';

const ProductDrawer = ({ visible, onClose, productId }) => {
  const [loading, setLoading] = useState(true);
  const [productDetails, setProductDetails] = useState({});
  const [modalVisible, setModalVisible] = useState(false);

  console.log('ProductDrawer component has been rendered');

  useEffect(() => {
    if (visible) {
      callGetDetails();
    }
  }, [visible]);

  useEffect(() => {
    if (visible) {
      setLoading(false);
    }
  }, [productDetails]);

  const callGetDetails = async () => {
    setLoading(true);
    console.log('Llamando al backend para obtener detalles de un producto:');
    console.log(`http://localhost:3001/api/getProducts?id=${productId}`);
    try {
      const response = await fetch(
        `http://localhost:3001/api/getProductDetails?id=${productId}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      const data = await response.json();
      setProductDetails(data.product);
      // addResults(data.products);
    } catch (error) {
      console.error('Error cargando los datos del backend:', error);
    }
  };

  const showModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const basicProductInfoItems = [
    { key: '1', label: 'Id', children: productDetails.id },
    { key: '1', label: 'Id de articulo', children: productDetails.article_id },
    { key: '1', label: 'Título', children: productDetails.title },
    { key: '2', label: 'Descripción', children: productDetails.description },
    { key: '3', label: 'Precio', children: `$${productDetails.price}` },
    { key: '4', label: 'Estado', children: productDetails.state },
    {
      key: '5',
      label: 'Fecha de Creación',
      children: new Date(productDetails.creation_date).toLocaleDateString(),
    },
    { key: '6', label: 'Categoría', children: productDetails.category?.name },
    { key: '7', label: 'Vistas', children: productDetails.views },
    { key: '8', label: 'Favoritos', children: productDetails.favorites },
    {
      key: '9',
      label: 'URL del Artículo',
      children: (
        <a
          href={productDetails.article_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver Publicación
        </a>
      ),
    },
  ];

  const additionalProductDetailsItems = [
    { key: '1', label: 'Código Postal', children: productDetails.postal_code },
    { key: '2', label: 'Ciudad', children: productDetails.city },
    {
      key: '3',
      label: 'Estado del Artículo',
      children: productDetails.article_status,
    },
    {
      key: '4',
      label: 'Permite Envío',
      children: productDetails.allows_shipping ? 'Sí' : 'No',
    },
    {
      key: '5',
      label: 'Reservado',
      children: productDetails.reserved_date ? 'Sí' : 'No',
    },
    { key: '6', label: 'Marca', children: productDetails.w_brand || 'N/A' },
    { key: '7', label: 'Modelo', children: productDetails.w_model || 'N/A' },
    {
      key: '8',
      label: 'Subcategoría',
      children: productDetails.w_sub_category || 'N/A',
    },
  ];

  const advancedProductDetailsItems = [
    {
      key: '4',
      label: 'Especificaciones',
      children: productDetails.specs?.map((spec) => spec?.name).join(', '),
    },
    {
      key: '1',
      label: 'Etiquetas',
      children: productDetails.tags?.map((tag) => tag?.name).join(', '),
    },
    {
      key: '2',
      label: 'Extras',
      children: productDetails.extras?.map((extra) => extra?.name).join(', '),
    },
    {
      key: '3',
      label: 'Defectos',
      children:
        productDetails.defects?.length > 0
          ? productDetails.defects?.map((defect) => defect?.name).join(', ')
          : 'N/A',
    },
  ];

  const collapsePanels = [
    {
      key: '1',
      label: 'Información básica del Producto',
      children: (
        <Descriptions
          bordered
          column={1}
          size="small"
          items={basicProductInfoItems}
        />
      ),
    },
    {
      key: '2',
      label: 'Detalles Adicionales',
      children: (
        <Descriptions
          bordered
          column={1}
          size="small"
          items={additionalProductDetailsItems}
        />
      ),
    },
    {
      key: '3',
      label: 'Detalles avanzados',
      children: (
        <Descriptions
          bordered
          column={1}
          size="small"
          items={advancedProductDetailsItems}
        />
      ),
    },
  ];

  return (
    <>
      <Drawer
        width={520}
        title="Más información"
        placement="right"
        onClose={onClose}
        open={visible}
        styles={{ body: { padding: 16 } }}
        extra={
          <Space>
            {' '}
            <Button type="primary" onClick={showModal}>
              Editar
            </Button>
          </Space>
        }
      >
        {loading ? (
          <ProductDrawerSkeleton />
        ) : (
          <>
            <Carousel
              arrows
              draggable
              style={{
                height: '488px',
                overflow: 'hidden',
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                marginBottom: 8,
              }}
            >
              {productDetails.images?.map((src, index) => (
                <div
                  key={index}
                  style={{ display: 'flex', justifyContent: 'center' }}
                >
                  <Image.PreviewGroup items={productDetails.images}>
                    <Image
                      src={src}
                      alt={`Imagen ${index + 1}`}
                      style={{
                        width: '488px',
                        height: '488px',
                        objectFit: 'cover',
                      }}
                    />
                  </Image.PreviewGroup>
                </div>
              ))}
            </Carousel>
            <Collapse
              ghost
              defaultActiveKey={['1']}
              style={{ margin: 0 }}
              items={collapsePanels}
            ></Collapse>
          </>
        )}
      </Drawer>
      <EditProductModal
        visible={modalVisible}
        onClose={closeModal}
        productId={productId}
      />
    </>
  );
};

export default ProductDrawer;
