import React, { useState } from 'react';
import { List, Space, Carousel, Image, Tooltip } from 'antd';
import mockedProducts from './mockedProducts';
import {
  EditOutlined,
  EllipsisOutlined,
  ExportOutlined,
} from '@ant-design/icons';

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

const IconText = ({ icon, text }) => (
  <Space>
    {React.createElement(icon)}
    {text}
  </Space>
);

const data = mockedProducts.results.map((product, i) => ({
  href: product.article_url,
  title: product.title,
  description: product.description,
  price: `${product.price}€`,
  images: transformImagesToArray(product).images,
  article_url: product.article_url,
  time_to_sell: product.time_to_sell,
}));

const ProductsTable = () => {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const showDrawer = () => {
    setDrawerVisible(true);
  };

  const closeDrawer = () => {
    setDrawerVisible(false);
  };

  const showModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <>
      <List
        itemLayout="vertical"
        size="large"
        pagination={{
          onChange: (page) => {
            console.log(page);
          },
          pageSize: 3,
        }}
        dataSource={data}
        renderItem={(item) => (
          <List.Item
            key={item.title}
            actions={[
              <Tooltip title="Ir a la publicación">
                <ExportOutlined
                  key="export"
                  onClick={() => window.open(item.article_url, '_blank')}
                />
              </Tooltip>,
              <Tooltip title="Editar producto">
                <EditOutlined key="edit" onClick={showModal} />
              </Tooltip>,
              <Tooltip title="Más información">
                <EllipsisOutlined key="more-info" onClick={showDrawer} />
              </Tooltip>,
            ]}
            extra={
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
                {item.images?.map((src, index) => (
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
            }
          >
            <List.Item.Meta
              title={<a href={item.href}>{item.title}</a>}
              description={item.description}
            />
            {item.price}
          </List.Item>
        )}
      />
    </>
  );
};

export default ProductsTable;
