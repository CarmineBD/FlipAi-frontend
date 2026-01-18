import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AsideFilters from '../../components/AsideFilters/AsideFilters';
import ProductList from '../../components/ProductList/ProductList';
import PaginationBar from '../../components/PaginationBar/PaginationBar';
import SearchBar from '../../components/SearchBar/SearchBar';
import './ReservedProducts.css';

const ReservedProducts = () => {
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);

  // Function to fetch the product data from the server with filters and pagination
  const fetchProducts = async (filters, start) => {
    try {
      const response = await axios.get('http://192.168.0.16:3000/api/data', {
        params: { ...filters, start },
      });
      console.log(response.request.responseURL);
      setProducts(response.data.results); // Update the products state with the fetched data
      setTotalProducts(response.data.totalResults); // Update the products state with the fetched data

      setTotalPages((response.data.totalResults / 100).toFixed(0)); // Set the total number of pages
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  // Function to handle manual verification of a product
  const handleVerifyProduct = async (dataForm) => {
    try {
      // Perform API call to update the product data for the given productId
      const response = await axios.patch(`http://192.168.0.16:3000/api/edit`, {
        ...dataForm,
      });

      console.log(dataForm);

      // Update the product state in the products list with the new data
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === dataForm.id ? { ...product, ...dataForm } : product
        )
      );
    } catch (error) {
      console.error('Error verifying product:', error);
    }
  };

  // Function to handle filter submission from AsideFilters and PaginationBar
  const handleFilterSubmit = (newFilters) => {
    setCurrentPage(1);
    setFilters((prevFilters) => ({ ...prevFilters, ...newFilters }));
    fetchProducts({ ...filters, ...newFilters }, 0);
  };

  // Function to handle pagination page change
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    fetchProducts(filters, (newPage - 1) * 1);
  };

  useEffect(() => {
    fetchProducts(filters, 0);
  }, []);

  useEffect(() => {
    if (products.length === 0) {
      setLoading(true); // Muestra "Cargando..." si no hay productos
    } else {
      setLoading(false); // Oculta "Cargando..." cuando se cargan los productos
    }
  }, [products.length]);

  return (
    <div className="d-flex ">
      <div className="aside-container d-none d-lg-block">
        <AsideFilters onFilterSubmit={handleFilterSubmit} />
      </div>
      <div className="content-container p-0">
        <div className="searchBar-container">
          <SearchBar
            className="sticky-element"
            onFilterSubmit={handleFilterSubmit}
          />
        </div>
        <div className="content">
          {loading ? (
            <div className="loading-container">
              <img src="/assets/loading.gif" alt="Cargando..." />
              <p>Cargando productos...</p>
            </div>
          ) : (
            <>
              <PaginationBar
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
              <ProductList
                products={products}
                totalProducts={totalProducts}
                onVerifyProduct={handleVerifyProduct}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservedProducts;
