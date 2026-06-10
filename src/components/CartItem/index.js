import CartContext from "../../context/CartContext";

const CartItem = (props) => {
  const { item } = props;

  const { dish_id, dish_name, dish_image, dish_price, quantity } = item;

  return (
    <CartContext.Consumer>
      {(value) => {
        const {
          incrementCartItemQuantity,
          decrementCartItemQuantity,
          removeCartItem,
        } = value;

        return (
          <div>
            <img src={dish_image} alt={dish_name} width="100" />

            <h3>{dish_name}</h3>

            <p>{dish_price * quantity}</p>

            <button
              type="button"
              onClick={() => decrementCartItemQuantity(dish_id)}
            >
              -
            </button>

            <p>{quantity}</p>

            <button
              type="button"
              onClick={() => incrementCartItemQuantity(dish_id)}
            >
              +
            </button>

            <button type="button" onClick={() => removeCartItem(dish_id)}>
              Remove
            </button>
          </div>
        );
      }}
    </CartContext.Consumer>
  );
};

export default CartItem;
