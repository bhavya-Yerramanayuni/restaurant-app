import { useEffect, useState, useContext } from "react";
import Header from "../Header";
import CartContext from "../../context/CartContext";

const Home = () => {
  const [restaurantName, setRestaurantName] = useState("");
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [counts, setCounts] = useState({});

  const { addCartItem } = useContext(CartContext);

  useEffect(() => {
    const getData = async () => {
      const response = await fetch(
        "https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details"
      );

      const data = await response.json();

      const apiData = data[0];

      setRestaurantName(apiData.restaurant_name);
      setCategories(apiData.table_menu_list);
    };

    getData();
  }, []);

  const increment = (id) => {
    setCounts((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decrement = (id) => {
    if ((counts[id] || 0) > 0) {
      setCounts((prev) => ({
        ...prev,
        [id]: prev[id] - 1,
      }));
    }
  };

  const onClickAddToCart = (dish) => {
    addCartItem({
      ...dish,
      quantity: counts[dish.dish_id],
    });
  };

  const currentCategory = categories.length > 0 ? categories[activeTab] : null;

  return (
    <>
      <Header />

      <div>
        <h1>{restaurantName}</h1>

        <div className="tabs-container">
          {categories.map((each, index) => (
            <button
              key={each.menu_category_id}
              type="button"
              onClick={() => setActiveTab(index)}
            >
              {each.menu_category}
            </button>
          ))}
        </div>

        {currentCategory &&
          currentCategory.category_dishes.map((dish) => {
            const isAvailable = dish.dish_Availability !== false;

            return (
              <div key={dish.dish_id}>
                <h3>{dish.dish_name}</h3>

                <p>
                  {dish.dish_currency} {dish.dish_price}
                </p>

                <p>{dish.dish_description}</p>

                <p>{dish.dish_calories} calories</p>

                {!isAvailable && <p>Not available</p>}

                {isAvailable && (
                  <div>
                    <button
                      type="button"
                      onClick={() => decrement(dish.dish_id)}
                    >
                      -
                    </button>

                    <p>{counts[dish.dish_id] || 0}</p>

                    <button
                      type="button"
                      onClick={() => increment(dish.dish_id)}
                    >
                      +
                    </button>
                  </div>
                )}

                {dish.addonCat && dish.addonCat.length > 0 && (
                  <p>Customizations available</p>
                )}

                {isAvailable && (counts[dish.dish_id] || 0) > 0 && (
                  <button type="button" onClick={() => onClickAddToCart(dish)}>
                    ADD TO CART
                  </button>
                )}

                <img src={dish.dish_image} alt={dish.dish_name} width="120" />
              </div>
            );
          })}
      </div>
    </>
  );
};

export default Home;
