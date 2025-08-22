'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

// Sample menu items - you can import this from your menu data
const menuItems = {
  1: { id: 1, title: "Burger", image: "/burger.png", text: "Delicious burger with fresh ingredients", price: 12.99, category: "Main" },
  2: { id: 2, title: "Mexican", image: "/mexican.png", text: "Spicy and flavorful Mexican cuisine", price: 15.99, category: "Main" },
  3: { id: 3, title: "Pizza", image: "/pizza.png", text: "Authentic Italian pizza", price: 18.99, category: "Main" },
  4: { id: 4, title: "Sushi", image: "/sushi.png", text: "Fresh Japanese sushi rolls", price: 22.99, category: "Main" },
  5: { id: 5, title: "Bbq", image: "/bbq.png", text: "Delicious grilled BBQ", price: 19.99, category: "Main" },
  6: { id: 6, title: "Indian", image: "/indian.png", text: "Creamy and cheesy Indian dishes", price: 16.99, category: "Main" },
  7: { id: 7, title: "Sea Food", image: "/Sea food.png", text: "Fresh and tasty seafood dishes", price: 24.99, category: "Main" },
  8: { id: 8, title: "Salad", image: "/Salad.png", text: "Healthy and fresh salad options", price: 9.99, category: "Appetizer" },
  9: { id: 9, title: "Noodles", image: "/Noodles.png", text: "Italian Noodles with rich sauces", price: 14.99, category: "Main" },
  10: { id: 10, title: "Meat", image: "/Meat.png", text: "Delicious grilled meat dishes", price: 21.99, category: "Main" },
  11: { id: 11, title: "Sandwich", image: "/Sandwich.png", text: "Creamy and cheesy sandwich dishes", price: 11.99, category: "Main" },
};

const page = () => {
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    deliveryType: 'delivery',
    paymentMethod: 'card',
    specialInstructions: ''
  });
  const [currentStep, setCurrentStep] = useState(1); // 1: Menu, 2: Cart, 3: Checkout, 4: Confirmation
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ['All', 'Main', 'Appetizer'];
  
  const filteredItems = selectedCategory === 'All' 
    ? Object.values(menuItems)
    : Object.values(menuItems).filter(item => item.category === selectedCategory);

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate order submission
    setTimeout(() => {
      setCurrentStep(4);
      setIsSubmitting(false);
      // Clear cart after successful order
      setTimeout(() => {
        setCart([]);
        setCurrentStep(1);
      }, 5000);
    }, 2000);
  };

  const renderMenuStep = () => (
    <div className={styles.menu_section}>
      <div className={styles.menu_header}>
        <h1 className={styles.page_title}>🍴 Order Online</h1>
        <p className={styles.page_subtitle}>Choose your favorite dishes and add them to your cart</p>
      </div>

      {/* Category Filter */}
      <div className={styles.category_filter}>
        {categories.map(category => (
          <button
            key={category}
            className={`${styles.category_btn} ${selectedCategory === category ? styles.active : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className={styles.menu_grid}>
        {filteredItems.map((item) => (
          <div key={item.id} className={styles.menu_card}>
            <div className={styles.card_image_container}>
              <Image
                src={item.image}
                alt={item.title}
                width={200}
                height={200}
                className={styles.menu_image}
              />
              <div className={styles.price_badge}>${item.price}</div>
            </div>
            <div className={styles.card_content}>
              <h3 className={styles.item_title}>{item.title}</h3>
              <p className={styles.item_description}>{item.text}</p>
              <button 
                className={styles.add_to_cart_btn}
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCartStep = () => (
    <div className={styles.cart_section}>
      <div className={styles.cart_header}>
        <h2 className={styles.section_title}>🛒 Your Order</h2>
        <p className={styles.section_subtitle}>Review your items before checkout</p>
      </div>

      {cart.length === 0 ? (
        <div className={styles.empty_cart}>
          <div className={styles.empty_cart_icon}>🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some delicious items from our menu!</p>
          <button 
            className={styles.continue_shopping_btn}
            onClick={() => setCurrentStep(1)}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div className={styles.cart_items}>
            {cart.map((item) => (
              <div key={item.id} className={styles.cart_item}>
                <Image
                  src={item.image}
                  alt={item.title}
                  width={80}
                  height={80}
                  className={styles.cart_item_image}
                />
                <div className={styles.cart_item_details}>
                  <h4 className={styles.cart_item_title}>{item.title}</h4>
                  <p className={styles.cart_item_price}>${item.price.toFixed(2)}</p>
                </div>
                <div className={styles.quantity_controls}>
                  <button 
                    className={styles.quantity_btn}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className={styles.quantity}>{item.quantity}</span>
                  <button 
                    className={styles.quantity_btn}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div className={styles.item_total}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button 
                  className={styles.remove_btn}
                  onClick={() => removeFromCart(item.id)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          
          <div className={styles.cart_summary}>
            <div className={styles.summary_row}>
              <span>Subtotal ({getTotalItems()} items):</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className={styles.summary_row}>
              <span>Delivery Fee:</span>
              <span>$3.99</span>
            </div>
            <div className={styles.summary_row}>
              <span>Tax:</span>
              <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
            </div>
            <div className={styles.summary_total}>
              <span>Total:</span>
              <span>${(getTotalPrice() + 3.99 + (getTotalPrice() * 0.08)).toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderCheckoutStep = () => (
    <div className={styles.checkout_section}>
      <div className={styles.checkout_header}>
        <h2 className={styles.section_title}>📝 Checkout</h2>
        <p className={styles.section_subtitle}>Please fill in your details to complete your order</p>
      </div>

      <form onSubmit={handleSubmitOrder} className={styles.checkout_form}>
        <div className={styles.form_section}>
          <h3 className={styles.form_section_title}>Contact Information</h3>
          <div className={styles.form_row}>
            <div className={styles.form_group}>
              <label className={styles.form_label}>Full Name *</label>
              <input
                type="text"
                name="name"
                value={customerInfo.name}
                onChange={handleInputChange}
                className={styles.form_input}
                required
              />
            </div>
            <div className={styles.form_group}>
              <label className={styles.form_label}>Email *</label>
              <input
                type="email"
                name="email"
                value={customerInfo.email}
                onChange={handleInputChange}
                className={styles.form_input}
                required
              />
            </div>
          </div>
          <div className={styles.form_group}>
            <label className={styles.form_label}>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={customerInfo.phone}
              onChange={handleInputChange}
              className={styles.form_input}
              required
            />
          </div>
        </div>

        <div className={styles.form_section}>
          <h3 className={styles.form_section_title}>Delivery Information</h3>
          <div className={styles.form_group}>
            <label className={styles.form_label}>Delivery Type</label>
            <div className={styles.radio_group}>
              <label className={styles.radio_label}>
                <input
                  type="radio"
                  name="deliveryType"
                  value="delivery"
                  checked={customerInfo.deliveryType === 'delivery'}
                  onChange={handleInputChange}
                />
                <span>🚗 Delivery ($3.99)</span>
              </label>
              <label className={styles.radio_label}>
                <input
                  type="radio"
                  name="deliveryType"
                  value="pickup"
                  checked={customerInfo.deliveryType === 'pickup'}
                  onChange={handleInputChange}
                />
                <span>🏪 Pickup (Free)</span>
              </label>
            </div>
          </div>
          
          {customerInfo.deliveryType === 'delivery' && (
            <div className={styles.form_group}>
              <label className={styles.form_label}>Delivery Address *</label>
              <textarea
                name="address"
                value={customerInfo.address}
                onChange={handleInputChange}
                className={styles.form_textarea}
                rows="3"
                required
              />
            </div>
          )}
        </div>

        <div className={styles.form_section}>
          <h3 className={styles.form_section_title}>Payment Method</h3>
          <div className={styles.radio_group}>
            <label className={styles.radio_label}>
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={customerInfo.paymentMethod === 'card'}
                onChange={handleInputChange}
              />
              <span>💳 Credit/Debit Card</span>
            </label>
            <label className={styles.radio_label}>
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={customerInfo.paymentMethod === 'cash'}
                onChange={handleInputChange}
              />
              <span>💵 Cash on Delivery</span>
            </label>
          </div>
        </div>

        <div className={styles.form_section}>
          <h3 className={styles.form_section_title}>Special Instructions</h3>
          <div className={styles.form_group}>
            <textarea
              name="specialInstructions"
              value={customerInfo.specialInstructions}
              onChange={handleInputChange}
              className={styles.form_textarea}
              placeholder="Any special requests or dietary requirements..."
              rows="3"
            />
          </div>
        </div>

        <div className={styles.order_summary_sidebar}>
          <h4>Order Summary</h4>
          <div className={styles.summary_items}>
            {cart.map(item => (
              <div key={item.id} className={styles.summary_item}>
                <span>{item.title} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className={styles.summary_total}>
            Total: ${(getTotalPrice() + (customerInfo.deliveryType === 'delivery' ? 3.99 : 0) + (getTotalPrice() * 0.08)).toFixed(2)}
          </div>
        </div>
      </form>
    </div>
  );

  const renderConfirmationStep = () => (
    <div className={styles.confirmation_section}>
      <div className={styles.confirmation_content}>
        <div className={styles.success_icon}>✅</div>
        <h2 className={styles.confirmation_title}>Order Confirmed!</h2>
        <p className={styles.confirmation_message}>
          Thank you for your order! We've received your request and will start preparing your delicious meal.
        </p>
        <div className={styles.order_details}>
          <h3>Order Details</h3>
          <p><strong>Order ID:</strong> #ORD{Date.now().toString().slice(-6)}</p>
          <p><strong>Estimated Delivery:</strong> 30-45 minutes</p>
          <p><strong>Total:</strong> ${(getTotalPrice() + (customerInfo.deliveryType === 'delivery' ? 3.99 : 0) + (getTotalPrice() * 0.08)).toFixed(2)}</p>
        </div>
        <div className={styles.confirmation_actions}>
          <button 
            className={styles.track_order_btn}
            onClick={() => alert('Order tracking feature coming soon!')}
          >
            Track Your Order
          </button>
          <button 
            className={styles.new_order_btn}
            onClick={() => {
              setCurrentStep(1);
              setCart([]);
            }}
          >
            Place New Order
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={styles.order_container}>
      {/* Progress Steps */}
      <div className={styles.progress_bar}>
        <div className={`${styles.step} ${currentStep >= 1 ? styles.active : ''}`}>
          <span className={styles.step_number}>1</span>
          <span className={styles.step_label}>Menu</span>
        </div>
        <div className={`${styles.step} ${currentStep >= 2 ? styles.active : ''}`}>
          <span className={styles.step_number}>2</span>
          <span className={styles.step_label}>Cart</span>
        </div>
        <div className={`${styles.step} ${currentStep >= 3 ? styles.active : ''}`}>
          <span className={styles.step_number}>3</span>
          <span className={styles.step_label}>Checkout</span>
        </div>
        <div className={`${styles.step} ${currentStep >= 4 ? styles.active : ''}`}>
          <span className={styles.step_number}>4</span>
          <span className={styles.step_label}>Confirmation</span>
        </div>
      </div>

      {/* Cart Floating Button */}
      {cart.length > 0 && currentStep === 1 && (
        <button 
          className={styles.floating_cart_btn}
          onClick={() => setCurrentStep(2)}
        >
          🛒 {getTotalItems()} items - ${getTotalPrice().toFixed(2)}
        </button>
      )}

      {/* Navigation Buttons */}
      <div className={styles.navigation_buttons}>
        {currentStep > 1 && currentStep < 4 && (
          <button 
            className={styles.nav_btn_secondary}
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            ← Back
          </button>
        )}
        
        {currentStep === 2 && cart.length > 0 && (
          <button 
            className={styles.nav_btn_primary}
            onClick={() => setCurrentStep(3)}
          >
            Proceed to Checkout →
          </button>
        )}
        
        {currentStep === 3 && (
          <button 
            type="submit"
            form="checkout-form"
            className={`${styles.nav_btn_primary} ${isSubmitting ? styles.submitting : ''}`}
            disabled={isSubmitting}
            onClick={handleSubmitOrder}
          >
            {isSubmitting ? 'Processing...' : `Place Order - $${(getTotalPrice() + (customerInfo.deliveryType === 'delivery' ? 3.99 : 0) + (getTotalPrice() * 0.08)).toFixed(2)}`}
          </button>
        )}
      </div>

      {/* Main Content */}
      {currentStep === 1 && renderMenuStep()}
      {currentStep === 2 && renderCartStep()}
      {currentStep === 3 && renderCheckoutStep()}
      {currentStep === 4 && renderConfirmationStep()}
    </div>
  );
};

export default page;