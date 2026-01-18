import React from 'react';
import { Card, Carousel, Image, Typography, Tooltip } from 'antd';
import { convertUnixToDateSimple } from '../../../../utils/dateUtils';
import {
  EditOutlined,
  EllipsisOutlined,
  ExportOutlined,
} from '@ant-design/icons';
import { convertUnixToTime } from '../../../../utils/dateUtils';

const { Text } = Typography;
const { Meta } = Card;

const CardComponent = ({
  id,
  title,
  description,
  imageUrls,
  price,
  article_url,
  time_to_sell,
  showDrawer,
  showEditModal,
  reserved_date,
}) => {
  const actions = [
    <Tooltip title="Ir a la publicación">
      <ExportOutlined
        key="export"
        onClick={() => window.open(article_url, '_blank')}
      />
    </Tooltip>,
    <Tooltip title="Editar producto">
      <EditOutlined key="edit" onClick={() => showEditModal(id)} />{' '}
    </Tooltip>,
    <Tooltip title="Más información">
      <EllipsisOutlined key="more-info" onClick={() => showDrawer(id)} />{' '}
    </Tooltip>,
  ];

  return (
    <>
      <Card
        borderless="true"
        style={{
          width: 240,
          height: 'auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
        actions={actions}
        cover={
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
            {imageUrls?.map((src, index) => (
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
        <Tooltip title={title}>
          <Meta title={title} />
        </Tooltip>
        <Text
          style={{
            marginTop: 16,
            height: 50,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            whiteSpace: 'normal',
          }}
        >
          {description}
        </Text>

        <Text type="secondary">
          Reservado en: <Text strong>{convertUnixToTime(time_to_sell)}</Text>
        </Text>

        <br />
        <Text type="secondary">
          Precio: <Text strong>{price}€</Text>
        </Text>
        <br />
        <Text type="secondary">{convertUnixToDateSimple(reserved_date)}</Text>
      </Card>
    </>
  );
};

export default CardComponent;
