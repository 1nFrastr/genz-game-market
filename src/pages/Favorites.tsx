import { motion } from "framer-motion";
import { Heart, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { GameItemCard, type GameItem } from "@/components/GameItemCard";

interface FavoritesProps {
  favorites: string[];
  allItems: GameItem[];
  onAddToCart: (item: GameItem) => void;
  onToggleFavorite: (id: string) => void;
}

export function Favorites({ favorites, allItems, onAddToCart, onToggleFavorite }: FavoritesProps) {
  const favoriteItems = allItems.filter(item => favorites.includes(item.id));

  return (
    <div className="min-h-screen bg-background">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 animated-gradient opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,110,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(131,56,236,0.1),transparent_50%)]" />
      </div>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4"
        >
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 rounded-xl glass backdrop-blur-md hover:bg-primary/10 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </motion.button>
          </Link>
          <div>
            <h1 className="text-4xl font-bold text-gradient flex items-center gap-3">
              <Heart className="w-10 h-10 fill-primary text-primary" />
              My Favorites
            </h1>
            <p className="text-muted-foreground mt-2">
              {favoriteItems.length} item{favoriteItems.length !== 1 ? 's' : ''} in your collection
            </p>
          </div>
        </motion.div>

        {/* Favorites Grid */}
        {favoriteItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-20"
          >
            <div className="inline-block p-8 rounded-full glass mb-6">
              <Heart className="w-20 h-20 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-3">No Favorites Yet</h2>
            <p className="text-muted-foreground mb-6">
              Start adding items to your favorites by clicking the heart icon
            </p>
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl gradient-bg text-white font-bold text-lg shadow-lg hover:shadow-primary/50 transition-shadow"
              >
                Browse Items
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <GameItemCard
                  item={item}
                  onAddToCart={onAddToCart}
                  onToggleFavorite={onToggleFavorite}
                  isFavorite={true}
                />
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
