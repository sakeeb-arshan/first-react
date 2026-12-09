import { useDispatch, useSelector } from "react-redux";

import { useEffect } from "react";

import { fetchProducts } from "../redux/productsSlice";

function ReduxProducts() {

  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  // Call API when component loads
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>Product List</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>

          <img
            src={product.image}
            width="100"
            alt={product.title}
          />

          <p>Price: ${product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ReduxProducts;