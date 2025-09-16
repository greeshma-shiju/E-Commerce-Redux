
import { useSelector } from 'react-redux';

function CartView() {
  const cartItems = useSelector(state => state.cart.items);


const uniqueItems = cartItems.filter((item, index, self) =>
    index === self.findIndex(t => t.id === item.id)
  );

  return (
    <div className="container mt-5">
      <h4>Cart Items:</h4>
      <div className="row">
        {uniqueItems.map((item, idx) => (
          <div className="col-12 mb-4" key={idx}>
            <div className="card h-100 p-3">
              <div className="d-flex align-items-center">
                
                <div style={{ width: "150px" }}>
                  <img
                    src={item.image}
                    className="img-fluid"
                    style={{ height: "150px", objectFit: "contain" }}
                    alt={item.title}
                  />
                </div>

                
                <div className="ms-4">
                  <h6 className="card-title">{item.title}</h6>
                  <p className="card-text mb-1"><strong>Price:</strong> ${item.price}</p>
                  <p className="card-text mb-1"><strong>Category:</strong> {item.category}</p>
                  <p className="card-text mb-0">
                    <strong>Rating:</strong> {item.rating?.rate} ({item.rating?.count} reviews)
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartView;
