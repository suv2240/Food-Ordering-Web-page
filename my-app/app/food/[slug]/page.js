import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import styles from './page.module.css';

const foodData = {
  burger: { 
    title: "Burger", 
    description: "Delicious burger with fresh ingredients",
    image: "/burger.png",
    color: "#FF6B6B",
    gradient: "linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)",
    details: {
      cuisine: "American",
      prepTime: "15-20 min",
      rating: "4.8",
      price: "$12.99",
      ingredients: ["Beef Patty", "Fresh Lettuce", "Tomatoes", "Cheese", "Special Sauce"]
    }
  },
  mexican: { 
    title: "Mexican", 
    description: "Spicy and flavorful Mexican cuisine",
    image: "/mexican.png",
    color: "#FF9500",
    gradient: "linear-gradient(135deg, #FF9500 0%, #FFB347 100%)",
    details: {
      cuisine: "Mexican",
      prepTime: "20-25 min",
      rating: "4.7",
      price: "$15.99",
      ingredients: ["Spicy Peppers", "Fresh Cilantro", "Lime", "Avocado", "Corn Tortilla"]
    }
  },
  pizza: { 
    title: "Pizza", 
    description: "Authentic Italian pizza",
    image: "/pizza.png",
    color: "#FF4757",
    gradient: "linear-gradient(135deg, #FF4757 0%, #FF6B7A 100%)",
    details: {
      cuisine: "Italian",
      prepTime: "25-30 min",
      rating: "4.9",
      price: "$18.99",
      ingredients: ["Mozzarella", "Fresh Basil", "Tomato Sauce", "Pepperoni", "Thin Crust"]
    }
  },
  sushi: { 
    title: "Sushi", 
    description: "Fresh Japanese sushi rolls",
    image: "/sushi.png",
    color: "#2ED573",
    gradient: "linear-gradient(135deg, #2ED573 0%, #7BED9F 100%)",
    details: {
      cuisine: "Japanese",
      prepTime: "10-15 min",
      rating: "4.8",
      price: "$22.99",
      ingredients: ["Fresh Salmon", "Sushi Rice", "Nori", "Wasabi", "Pickled Ginger"]
    }
  },
  bbq: { 
    title: "BBQ", 
    description: "Delicious grilled BBQ",
    image: "/bbq.png",
    color: "#FF6348",
    gradient: "linear-gradient(135deg, #FF6348 0%, #FF7F68 100%)",
    details: {
      cuisine: "American",
      prepTime: "30-40 min",
      rating: "4.6",
      price: "$19.99",
      ingredients: ["Smoked Ribs", "BBQ Sauce", "Coleslaw", "Corn Bread", "Pickles"]
    }
  },
  indian: { 
    title: "Indian", 
    description: "Creamy and cheesy Indian dishes",
    image: "/indian.png",
    color: "#FFA502",
    gradient: "linear-gradient(135deg, #FFA502 0%, #FFB84D 100%)",
    details: {
      cuisine: "Indian",
      prepTime: "25-35 min",
      rating: "4.7",
      price: "$16.99",
      ingredients: ["Basmati Rice", "Curry Sauce", "Fresh Spices", "Naan Bread", "Yogurt"]
    }
  },
  "sea-food": { 
    title: "Sea Food", 
    description: "Fresh and tasty seafood dishes",
    image: "/Sea food.png",
    color: "#3742FA",
    gradient: "linear-gradient(135deg, #3742FA 0%, #5352ED 100%)",
    details: {
      cuisine: "Mediterranean",
      prepTime: "20-25 min",
      rating: "4.8",
      price: "$24.99",
      ingredients: ["Fresh Shrimp", "Grilled Fish", "Lemon", "Herbs", "Garlic Butter"]
    }
  },
  salad: { 
    title: "Salad", 
    description: "Healthy and fresh salad options",
    image: "/Salad.png",
    color: "#2ED573",
    gradient: "linear-gradient(135deg, #2ED573 0%, #7BED9F 100%)",
    details: {
      cuisine: "Healthy",
      prepTime: "10-12 min",
      rating: "4.5",
      price: "$9.99",
      ingredients: ["Mixed Greens", "Cherry Tomatoes", "Cucumbers", "Dressing", "Nuts"]
    }
  },
  noodles: { 
    title: "Noodles", 
    description: "Italian Noodles with rich sauces",
    image: "/Noodles.png",
    color: "#FF6B35",
    gradient: "linear-gradient(135deg, #FF6B35 0%, #FF8A5B 100%)",
    details: {
      cuisine: "Italian",
      prepTime: "15-20 min",
      rating: "4.6",
      price: "$14.99",
      ingredients: ["Pasta", "Rich Sauce", "Parmesan", "Fresh Herbs", "Olive Oil"]
    }
  },
  meat: { 
    title: "Meat", 
    description: "Delicious grilled meat dishes",
    image: "/Meat.png",
    color: "#8B4513",
    gradient: "linear-gradient(135deg, #8B4513 0%, #A0522D 100%)",
    details: {
      cuisine: "American",
      prepTime: "25-30 min",
      rating: "4.7",
      price: "$21.99",
      ingredients: ["Prime Cut", "Seasonings", "Grilled Vegetables", "Sauce", "Herbs"]
    }
  },
  sandwich: { 
    title: "Sandwich", 
    description: "Creamy and cheesy sandwich dishes",
    image: "/Sandwich.png",
    color: "#F39C12",
    gradient: "linear-gradient(135deg, #F39C12 0%, #F4B942 100%)",
    details: {
      cuisine: "American",
      prepTime: "8-12 min",
      rating: "4.4",
      price: "$8.99",
      ingredients: ["Fresh Bread", "Premium Cheese", "Deli Meat", "Lettuce", "Mayo"]
    }
  },
};

export default function FoodPage({ params }) {
  const { slug } = params;
  const food = foodData[slug];
  
  if (!food) return notFound();

  return (
    <div className={styles.container} style={{'--food-color': food.color, '--food-gradient': food.gradient}}>
      {/* Background Elements */}
      <div className={styles.backgroundPattern}></div>
      <div className={styles.floatingElements}>
        <div className={styles.floatingElement}></div>
        <div className={styles.floatingElement}></div>
        <div className={styles.floatingElement}></div>
      </div>

      {/* Back Button */}
      <Link href="/" className={styles.backButton}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M19 12H5m7-7l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to Home
      </Link>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Hero Section */}
        <div className={styles.hero}>
          <div className={styles.imageContainer}>
            <Image
              src={food.image}
              alt={food.title}
              width={300}
              height={300}
              className={styles.foodImage}
              priority
            />
            <div className={styles.imageGlow}></div>
          </div>
          
          <div className={styles.heroText}>
            <h1 className={styles.title}>{food.title}</h1>
            <p className={styles.description}>{food.description}</p>
            
            <div className={styles.rating}>
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.floor(food.details.rating) ? styles.starFilled : styles.star}>★</span>
              ))}
              <span className={styles.ratingText}>({food.details.rating})</span>
            </div>
            
            <div className={styles.price}>{food.details.price}</div>
          </div>
        </div>

        {/* Details Cards */}
        <div className={styles.detailsGrid}>
          <div className={styles.card}>
            <div className={styles.cardIcon}>🍴</div>
            <h3>Cuisine</h3>
            <p>{food.details.cuisine}</p>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardIcon}>⏱️</div>
            <h3>Prep Time</h3>
            <p>{food.details.prepTime}</p>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardIcon}>⭐</div>
            <h3>Rating</h3>
            <p>{food.details.rating}/5.0</p>
          </div>
        </div>

        {/* Ingredients Section */}
        <div className={styles.ingredientsSection}>
          <h2 className={styles.sectionTitle}>Fresh Ingredients</h2>
          <div className={styles.ingredients}>
            {food.details.ingredients.map((ingredient, index) => (
              <div key={index} className={styles.ingredient}>
                <span className={styles.ingredientIcon}>🌟</span>
                {ingredient}
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className={styles.actions}>
          <button className={styles.primaryButton}>
            <span className={styles.buttonIcon}>🛒</span>
            Add to Cart
          </button>
          <button className={styles.secondaryButton}>
            <span className={styles.buttonIcon}>❤️</span>
            Add to Favorites
          </button>
        </div>
      </div>
    </div>
  );
}