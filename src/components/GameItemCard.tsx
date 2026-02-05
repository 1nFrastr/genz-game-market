import { motion } from "framer-motion";
import { Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { genZCardHover } from "@/lib/animations";

export interface GameItem {
  id: string;
  name: string;
  price: number;
  image: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  category: string;
}

interface GameItemCardProps {
  item: GameItem;
  onAddToCart: (item: GameItem) => void;
  onToggleFavorite: (id: string) => void;
  isFavorite: boolean;
}

const rarityColors = {
  common: "from-gray-500 to-gray-600",
  rare: "from-blue-500 to-blue-600",
  epic: "from-purple-500 to-purple-600",
  legendary: "from-yellow-500 to-orange-600"
};

const rarityGlow = {
  common: "shadow-gray-500/20",
  rare: "shadow-blue-500/40",
  epic: "shadow-purple-500/40",
  legendary: "shadow-yellow-500/50"
};

export function GameItemCard({ item, onAddToCart, onToggleFavorite, isFavorite }: GameItemCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      whileHover={genZCardHover}
      className={`relative overflow-hidden rounded-2xl bg-card border border-border ${rarityGlow[item.rarity]} transition-shadow duration-300`}
    >
      {/* Rarity Badge */}
      <div className={`absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-xs font-bold uppercase bg-gradient-to-r ${rarityColors[item.rarity]} text-white shadow-lg`}>
        {item.rarity}
      </div>

      {/* Favorite Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onToggleFavorite(item.id)}
        className="absolute top-3 right-3 z-10 p-2 rounded-full glass backdrop-blur-md"
      >
        <Heart
          className={`w-5 h-5 ${isFavorite ? "fill-primary text-primary" : "text-white"} transition-colors`}
        />
      </motion.button>

      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-muted">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-muted via-muted-foreground/20 to-muted animate-pulse" />
        )}
        <img
          src={item.image}
          alt={item.name}
          className={`w-full h-full object-cover transition-all duration-500 ${imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
          onLoad={() => setImageLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Category Tag */}
        <span className="inline-block px-2 py-1 text-xs rounded-md bg-secondary/20 text-secondary-foreground">
          {item.category}
        </span>

        {/* Name */}
        <h3 className="font-bold text-lg leading-tight line-clamp-2">{item.name}</h3>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-2xl font-bold text-gradient">
              ${item.price}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddToCart(item)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg hover:shadow-primary/50 transition-shadow"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
