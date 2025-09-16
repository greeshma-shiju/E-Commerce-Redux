
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { addToCart } from '../product-list/CartSlice';

function ProductCard({ product }) {
   
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function onADCClick() {
    dispatch(addToCart(product));
    navigate("/Cart");
  }

  return (
    <div className="col-md-4 mb-4" style={{ paddingTop: '95px'}}>
      <div className="card h-100">
        <img src={product.image} className="p-3" style={{ height: "150px", objectFit: "contain" }} alt={product.title} />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title">
            <Link to={`/Products/${product.id}`}>{product.title}</Link>
          </h6>
          <p className="card-text">${product.price}</p>
          <p className="card-text">Category: {product.category}</p>
          <p className="card-text">Rating: {product.rating.rate} ({product.rating.count} reviews)</p>
          <button className="btn btn-primary btn-sm mt-auto" style={{ width: "100px" }} onClick={onADCClick}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
