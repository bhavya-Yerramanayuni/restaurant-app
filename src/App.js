import {useEffect, useState} from 'react'
import {FaShoppingCart} from 'react-icons/fa'
import './App.css'

const App = () => {
  const [restaurantName, setRestaurantName] = useState('')
  const [categories, setCategories] = useState([])
  const [activeTab, setActiveTab] = useState(0)
  const [cartCount, setCartCount] = useState(0)
  const [counts, setCounts] = useState({})

  useEffect(() => {
    const getData = async () => {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      const data = await response.json()

      const apiData = data[0]

      setRestaurantName(apiData.restaurant_name)
      setCategories(apiData.table_menu_list)
    }

    getData()
  }, [])

  const increment = id => {
    setCounts(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }))
    setCartCount(prev => prev + 1)
  }

  const decrement = id => {
    if ((counts[id] || 0) > 0) {
      setCounts(prev => ({
        ...prev,
        [id]: prev[id] - 1,
      }))
      setCartCount(prev => prev - 1)
    }
  }

  const currentCategory = categories.length > 0 ? categories[activeTab] : null

  return (
    <div>
      {/* HEADER */}
      <div className="header">
        <h1>{restaurantName}</h1>

        <div className="cart-section">
          <FaShoppingCart />
          <span>{cartCount}</span>
        </div>
      </div>

      {/* TABS */}
      <div className="tabs-container">
        {categories.map((each, index) => (
          <button
            key={each.menu_category_id}
            type="button"
            className={activeTab === index ? 'active-tab' : 'tab'}
            onClick={() => setActiveTab(index)}
          >
            {each.menu_category}
          </button>
        ))}
      </div>

      {/* DISHES */}
      <div>
        {currentCategory &&
          currentCategory.category_dishes.map(dish => {
            const isAvailable = dish.dish_Availability !== false

            return (
              <div key={dish.dish_id} className="dish-card">
                <div>
                  <h3>{dish.dish_name}</h3>

                  <p>
                    {dish.dish_currency} {dish.dish_price}
                  </p>

                  <p>{dish.dish_description}</p>

                  <p>{dish.dish_calories} calories</p>

                  {!isAvailable && <p>Not available</p>}

                  {isAvailable && (
                    <div className="counter">
                      <button
                        type="button"
                        onClick={() => decrement(dish.dish_id)}
                      >
                        -
                      </button>

                      <span>{counts[dish.dish_id] || 0}</span>

                      <button
                        type="button"
                        onClick={() => increment(dish.dish_id)}
                      >
                        +
                      </button>
                    </div>
                  )}

                  {dish.addonCat && dish.addonCat.length > 0 && (
                    <p className="customization">Customizations available</p>
                  )}
                </div>

                <img
                  src={dish.dish_image}
                  alt={dish.dish_name}
                  className="dish-image"
                />
              </div>
            )
          })}
      </div>
    </div>
  )
}

export default App
