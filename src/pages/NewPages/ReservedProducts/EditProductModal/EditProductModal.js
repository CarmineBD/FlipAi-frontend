import React, { useState, useEffect } from 'react';
import {
  Modal,
  Form,
  Select,
  Button,
  Spin,
  message,
  Row,
  Col,
  Space,
} from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import EditProductModalSkeleton from './EditProductModalSkeleton';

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
  { value: 'manual_confirmed1', label: 'A medias' },
  { value: 'manual_confirmed2', label: 'Sin chequear' },
  { value: 'manual_confirmed3', label: 'Ambiguo' },
  { value: 'manual_confirmed4', label: 'Irrelevante' },
  { value: 'manual_confirmed5', label: 'Des-reservado?' },
  { value: 'manual_confirmed6', label: 'Mucho tiempo reservado?' },
  { value: 'manual_confirmed7', label: 'Borrado?' },
];

const EditProductModal = ({ visible, onClose, productId }) => {
  const [loading, setLoading] = useState(true);
  const [productDetails, setProductDetails] = useState({});
  const [isEdited, setIsEdited] = useState(false);
  const [form] = Form.useForm();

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

  // useEffect(() => {
  //   if (!visible) return;
  //   console.log('Cargando datos del producto:', productId);
  //   setLoading(true);
  //   setTimeout(() => {
  //     fetch('/mocks/mockedProductDetails.json')
  //       .then((response) => response.json())
  //       .then((data) => {
  //         setProductDetails(data.product);
  //         setLoading(false);
  //       })
  //       .catch((error) => {
  //         console.error('Error al cargar los datos:', error);
  //         setLoading(false);
  //       });
  //   }, 1000);
  // }, [visible]);

  const handleOk = () => {
    if (isEdited) {
      Modal.confirm({
        title: 'Guardar',
        content: '¿Estás seguro de que quieres guardar los cambios?',
        okText: 'Sí, guardar cambios',
        cancelText: 'Cancelar',
        centered: true,

        onOk: () => {
          handleSaveChanges();
        },
      });
    } else {
      onClose();
    }
  };

  const handleCancel = () => {
    if (isEdited) {
      Modal.confirm({
        title: 'Salir sin guardar',
        content:
          '¿Estás seguro de que quieres salir sin guardar los cambios? Los cambios realizados se perderán.',
        okText: 'Sí, salir sin guardar',
        cancelText: 'Seguir editando',
        onOk: onClose,
        centered: true,
      });
    } else {
      onClose();
    }
  };
  const handleDelete = () => {
    Modal.confirm({
      title: 'Eliminar Producto',
      content: (
        <>
          ¿Estás seguro de que quieres <b>eliminar permanentemente</b> este
          producto? Esta acción no se puede deshacer.
        </>
      ),
      okText: 'Eliminar',
      cancelText: 'Seguir editando',
      okButtonProps: { type: 'primary', danger: true },
      centered: true,
      icon: <ExclamationCircleOutlined />,
      onOk: deleteProduct,
    });
  };

  const deleteProduct = async () => {
    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(
          `Error al eliminar el producto: ${response.statusText}`
        );
      }

      message.success('Producto eliminado correctamente');
      onClose();
    } catch (error) {
      message.error(`No se pudo eliminar el producto: ${error.message}`);
    }
  };

  const handleSaveChanges = async () => {
    try {
      // Aquí iría la llamada a tu API para guardar los cambios
      const updatedValues = form.getFieldsValue();

      // Suponiendo que usas fetch o axios para hacer la llamada al servidor:
      const response = await fetch('/api/guardar-cambios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedValues),
      });

      // Verificar si la respuesta es exitosa (200-299)
      if (response.ok) {
        message.success('Cambios guardados correctamente');
        onClose();
      } else {
        throw new Error(
          'Hubo un error al guardar los cambios. Intenta de nuevo.'
        );
      }
    } catch (error) {
      message.error(`Error: ${error.message}`); // Muestra el mensaje de error
    }
  };

  const handleChange = () => {
    setIsEdited(true);
  };

  return (
    <Modal
      centered
      open={visible}
      title="Editar Producto"
      onCancel={handleCancel}
      footer={[
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button key="delete" type="primary" danger onClick={handleDelete}>
            Eliminar
          </Button>
          <Space>
            <Button key="back" onClick={handleCancel}>
              Cancelar
            </Button>
            <Button
              key="submit"
              type="primary"
              onClick={handleOk}
              disabled={!isEdited}
            >
              Guardar
            </Button>
          </Space>
        </div>,
      ]}
    >
      {loading ? (
        <EditProductModalSkeleton />
      ) : (
        <Form
          layout="vertical"
          onValuesChange={handleChange}
          form={form}
          initialValues={{
            manual_confirmed: productDetails.manual_confirmed,
            real_state: productDetails.real_state,
            sub_category: productDetails.sub_category?.name,
            brand: productDetails.brand?.name,
            product_type: productDetails.product_type?.name,
            model: productDetails.model?.name,
            color: productDetails.color?.name || 'No especificado',
            specs: productDetails.specs?.map((spec) => spec.name) || [],
            defects: productDetails.defects?.map((defect) => defect.name) || [],
            extras: productDetails.extras?.map((extra) => extra.name) || [],
            tags: productDetails.tags?.map((tag) => tag.name) || [],
          }}
        >
          <div>{productDetails.manual_confirmed}</div>
          <Form.Item label="Confirmación Manual" name="manual_confirmed">
            <Select
              value={productDetails.manual_confirmed}
              allowClear
              placeholder="Selecciona un Estado de confirmación manual"
              options={ManualConfirmedOptions}
            />
          </Form.Item>

          <Form.Item label="Estado real" name="real_state">
            <Select
              allowClear
              placeholder="Selecciona un Estado real del producto"
              options={RealStateOptions}
            />
          </Form.Item>

          <Form.Item label="Subcategoría" name="sub_category">
            <Select
              allowClear
              placeholder="Selecciona una sub-categoría"
              options={SubCategoryOptions}
            ></Select>
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Marca" name="brand">
                <Select
                  allowClear
                  placeholder="Selecciona una marca"
                  options={BrandOptions}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Tipo de Producto" name="product_type">
                <Select
                  allowClear
                  placeholder="Selecciona un tipo de producto"
                  options={productTypeOptions}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Modelo" name="model">
                <Select
                  allowClear
                  placeholder="Selecciona un modelo"
                  options={ModelOptions}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Color" name="color">
                <Select
                  allowClear
                  placeholder="Selecciona un color"
                  options={ColorOptions}
                />
              </Form.Item>
            </Col>
          </Row>

          {/* El resto de los campos */}
          <Form.Item label="Especificaciones" name="specs">
            <Select
              mode="multiple"
              placeholder="Selecciona una o varias especificaciones"
              options={SpecsOptions}
              getPopupContainer={(trigger) => trigger.parentNode}
            />
          </Form.Item>

          <Form.Item label="Defectos" name="defects">
            <Select
              mode="multiple"
              placeholder="Selecciona uno o varios defectos"
              options={DefectsOptions}
              getPopupContainer={(trigger) => trigger.parentNode}
            />
          </Form.Item>

          <Form.Item label="Extras" name="extras">
            <Select
              mode="multiple"
              placeholder="Selecciona uno o varios extras"
              options={ExtrasOptions}
            />
          </Form.Item>

          <Form.Item label="Etiquetas" name="tags">
            <Select
              mode="multiple"
              placeholder="Selecciona una o varias etiquetas"
              options={TagsOptions}
              getPopupContainer={(trigger) => trigger.parentNode}
            />
          </Form.Item>
        </Form>
      )}
    </Modal>
  );
};

export default EditProductModal;
