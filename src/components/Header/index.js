import { Link, withRouter } from "react-router-dom";
import Cookies from "js-cookie";
import { FaShoppingCart } from "react-icons/fa";
import { useContext } from "react";
import CartContext from "../../context/CartContext";

const Header = (props) => {
  const { cartList } = useContext(CartContext);

  const cartCount = cartList.length;

  const onClickLogout = () => {
    Cookies.remove("jwt_token");

    const { history } = props;
    history.replace("/login");
  };

  return (
    <div className="header">
      <Link to="/">
        <h1>UNI Resto Cafe</h1>
      </Link>

      <div>
        <p>My Orders</p>

        <Link to="/cart">
          <button data-testid="cart" type="button">
            <FaShoppingCart />
          </button>
        </Link>

        <span>{cartCount}</span>

        <button type="button" onClick={onClickLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default withRouter(Header);
