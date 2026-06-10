import Header from "../Header";
import CartContext from "../../context/CartContext";
import CartListView from "../CartListView";
import EmptyCartView from "../EmptyCartView";

const Cart = () => (
  <CartContext.Consumer>
    {(value) => {
      const { cartList, removeAllCartItems } = value;

      const showEmptyView = cartList.length === 0;

      return (
        <>
          <Header />

          {showEmptyView ? (
            <EmptyCartView />
          ) : (
            <div>
              <button type="button" onClick={removeAllCartItems}>
                Remove All
              </button>

              <CartListView cartList={cartList} />
            </div>
          )}
        </>
      );
    }}
  </CartContext.Consumer>
);

export default Cart;
