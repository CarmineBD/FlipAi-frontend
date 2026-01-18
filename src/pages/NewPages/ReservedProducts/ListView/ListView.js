import React, { useEffect } from 'react';
import { Table, Carousel, Image, Tooltip, Typography, Divider } from 'antd';
import {
  EditOutlined,
  ExportOutlined,
  EllipsisOutlined,
} from '@ant-design/icons';

import { convertUnixToTime } from '../../../../utils/dateUtils';
import { render } from '@testing-library/react';

const { Text, Link, Paragraph } = Typography;
const ListView = ({ dataSource, showEditModal, showDrawer }) => {
  useEffect(() => {});
  console.log('ListView component has been rendered');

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
            height: '140px',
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
                  height: '140px',
                  objectFit: 'cover',
                }}
              />
            </div>
          ))}
        </Carousel>
      ),
    },
    {
      title: 'Descripción',
      width: '100%',
      render: (product) => (
        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'start',
            justifyContent: 'center',
          }}
        >
          <Text strong>{product.title}</Text>
          <Text
            type="secondary"
            style={{
              height: '140px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              whiteSpace: 'normal',
            }}
          >
            {product.description}
          </Text>

          {/* <Paragraph type="secondary">{product.description}</Paragraph> */}
        </div>
      ),
    },
    {
      title: 'Tiempo en reservarse',
      render: (product) => (
        <Text>{convertUnixToTime(product.time_to_sell)}</Text>
      ),
    },
    {
      title: 'Precio',
      render: (product) => <Text strong>{product.price}€</Text>,
    },

    {
      title: 'Acciones',
      render: (product) => (
        <div
          style={{
            height: '140px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Tooltip title="Ir a la publicación">
            <ExportOutlined
              key="export"
              onClick={() => window.open(product.article_url, '_blank')}
            />
          </Tooltip>
          <Divider />
          <Tooltip title="Editar producto">
            <EditOutlined
              key="edit"
              onClick={() => showEditModal(product.key)}
            />
          </Tooltip>
          <Divider />

          <Tooltip title="Click para ver detalles">
            <EllipsisOutlined
              key="more-info"
              onClick={() => showDrawer(product.key)}
            />
          </Tooltip>
        </div>
      ),
    },
  ];

  return <Table pagination={false} dataSource={dataSource} columns={columns} />;
};

export default React.memo(ListView);
