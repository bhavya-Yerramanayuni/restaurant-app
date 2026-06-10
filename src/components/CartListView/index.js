import CartItem from "../CartItem";

const CartListView = (props) => {
  const { cartList } = props;

  return (
    <div>
      {cartList.map((each) => (
        <CartItem key={each.dish_id} item={each} />
      ))}
    </div>
  );
};

export default CartListView;
