import React from 'react';
import { Skeleton, Form, Row, Col } from 'antd';

const EditProductModalSkeleton = ({ visible, handleCancel }) => {
  return (
    <>
      {/* Skeleton para Inputs */}
      <Form layout="vertical">
        <Form.Item label="Confirmación Manual" block={true}>
          <Skeleton.Input active block />
        </Form.Item>

        <Form.Item label="Estado real">
          <Skeleton.Input active block />
        </Form.Item>

        <Form.Item label="Subcategoría">
          <Skeleton.Input active block />
        </Form.Item>

        {/* Fila de Inputs con Skeleton */}
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Marca">
              <Skeleton.Input active block />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Tipo de Producto">
              <Skeleton.Input active block />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Modelo">
              <Skeleton.Input active block />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Color">
              <Skeleton.Input active block />
            </Form.Item>
          </Col>
        </Row>

        {/* Más campos de input */}
        <Form.Item label="Especificaciones">
          <Skeleton.Input active block />
        </Form.Item>

        <Form.Item label="Defectos">
          <Skeleton.Input active block />
        </Form.Item>

        <Form.Item label="Extras">
          <Skeleton.Input active block />
        </Form.Item>

        <Form.Item label="Etiquetas">
          <Skeleton.Input active block />
        </Form.Item>
      </Form>
    </>
  );
};

export default EditProductModalSkeleton;
