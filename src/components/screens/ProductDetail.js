
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../product-list/CartSlice';

function ProductDetail() {
  const { ProductId } = useParams();
  const [product, setProduct] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${ProductId}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(error => console.error(error));
  }, [ProductId]);

  function handleAddToCart() {
    dispatch(addToCart(product));
    navigate("/Cart");
  }

  return (
    <div className="container mt-5" style={{ paddingTop: '45px' }}>
      <div className="row">
        <div className="col-md-6 text-center">
          <img
            src={product.image}
            alt={product.title}
            className="p-3 border rounded"
            style={{ maxHeight: "300px", objectFit: "contain" }}
          />
        </div>
        <div className="col-md-6 d-flex flex-column">
          <h6 className="text-muted">Category: {product.category}</h6>
          <h2 className="mb-3">{product.title}</h2>
          <p>Price: ${product.price}</p>
          <p>{product.description}</p>
          <button className="btn btn-success mt-auto mb-5 w-50" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
