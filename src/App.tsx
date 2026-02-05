import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { ScrollToTop } from "./components/ScrollToTop";
import { HomePage } from "./pages/HomePage";
import { Favorites } from "./pages/Favorites";
import { Cart } from "./pages/Cart";
import { type GameItem } from "./components/GameItemCard";

// Mock data - Using AI-generated images from Minimax
const GAME_ITEMS: GameItem[] = [
  {
    id: "1",
    name: "Dragon Slayer Sword",
    price: 299,
    image: "/assets/dragon-sword.jpg",
    rarity: "legendary",
    category: "Weapons"
  },
  {
    id: "2",
    name: "Mystic Shield of Valor",
    price: 199,
    image: "/assets/mystic-shield.jpg",
    rarity: "epic",
    category: "Armor"
  },
  {
    id: "3",
    name: "Phoenix Wings",
    price: 499,
    image: "/assets/phoenix-wings.jpg",
    rarity: "legendary",
    category: "Cosmetics"
  },
  {
    id: "4",
    name: "Cyber Ninja Mask",
    price: 149,
    image: "/assets/cyber-mask.jpg",
    rarity: "rare",
    category: "Cosmetics"
  },
  {
    id: "5",
    name: "Energy Plasma Rifle",
    price: 349,
    image: "/assets/plasma-rifle.jpg",
    rarity: "epic",
    category: "Weapons"
  },
  {
    id: "6",
    name: "Stealth Cloak",
    price: 259,
    image: "/assets/stealth-cloak.jpg",
    rarity: "epic",
    category: "Armor"
  },
  {
    id: "7",
    name: "Rainbow Trail Effect",
    price: 99,
    image: "/assets/rainbow-trail.jpg",
    rarity: "rare",
    category: "Cosmetics"
  },
  {
    id: "8",
    name: "Thunderbolt Hammer",
    price: 279,
    image: "/assets/thunder-hammer.jpg",
    rarity: "epic",
    category: "Weapons"
  },
  {
    id: "9",
    name: "Crystal Armor Set",
    price: 399,
    image: "/assets/crystal-armor.jpg",
    rarity: "legendary",
    category: "Armor"
  },
  {
    id: "10",
    name: "Neon Skateboard",
    price: 179,
    image: "/assets/neon-skateboard.jpg",
    rarity: "rare",
    category: "Cosmetics"
  },
  {
    id: "11",
    name: "Shadow Dagger",
    price: 129,
    image: "/assets/shadow-dagger.jpg",
    rarity: "rare",
    category: "Weapons"
  },
  {
    id: "12",
    name: "Cyber Gloves",
    price: 89,
    image: "/assets/cyber-gloves.jpg",
    rarity: "common",
    category: "Armor"
  }
];

function App() {
  // Initialize state from localStorage
  const [cart, setCart] = useState<string[]>(() => {
    const saved = localStorage.getItem("gamemarket-cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("gamemarket-favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState("");

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem("gamemarket-cart", JSON.stringify(cart));
  }, [cart]);

  // Persist favorites to localStorage
  useEffect(() => {
    localStorage.setItem("gamemarket-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleAddToCart = (item: GameItem) => {
    setCart(prev => [...prev, item.id]);
    console.log(`Added ${item.name} to cart`);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => {
      const index = prev.indexOf(id);
      if (index > -1) {
        const newCart = [...prev];
        newCart.splice(index, 1);
        return newCart;
      }
      return prev;
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleUpdateQuantity = (id: string, change: number) => {
    if (change > 0) {
      // Increase quantity - add more of the same item
      setCart(prev => [...prev, id]);
    } else if (change < 0) {
      // Decrease quantity - remove one instance
      setCart(prev => {
        const index = prev.indexOf(id);
        if (index > -1) {
          const newCart = [...prev];
          newCart.splice(index, 1);
          return newCart;
        }
        return prev;
      });
    }
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-background">
        {/* Animated Background Gradient */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 animated-gradient opacity-20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,110,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(131,56,236,0.1),transparent_50%)]" />
        </div>

        <Header
          cartCount={cart.length}
          favoriteCount={favorites.length}
          onSearchChange={setSearchQuery}
        />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                allItems={GAME_ITEMS}
                cart={cart}
                favorites={favorites}
                searchQuery={searchQuery}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                allItems={GAME_ITEMS}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                allItems={GAME_ITEMS}
                onRemoveFromCart={handleRemoveFromCart}
                onClearCart={handleClearCart}
                onUpdateQuantity={handleUpdateQuantity}
              />
            }
          />
        </Routes>

        {/* Footer */}
        <footer className="mt-20 border-t border-border">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center text-muted-foreground">
              <p>© 2024 GameVault. Built with React + Framer Motion</p>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
