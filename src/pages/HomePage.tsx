import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { CategoryFilter } from "@/components/CategoryFilter";
import { GameItemCard, type GameItem } from "@/components/GameItemCard";

interface HomePageProps {
  allItems: GameItem[];
  cart: string[];
  favorites: string[];
  searchQuery?: string;
  onAddToCart: (item: GameItem) => void;
  onToggleFavorite: (id: string) => void;
}

const CATEGORIES = ["Weapons", "Armor", "Cosmetics"];

export function HomePage({ allItems, cart, favorites, searchQuery = "", onAddToCart, onToggleFavorite }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Filter items based on category and search
  const filteredItems = useMemo(() => {
    let items = allItems;

    if (selectedCategory !== "all") {
      items = items.filter(item => item.category === selectedCategory);
    }

    if (searchQuery) {
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return items;
  }, [allItems, selectedCategory, searchQuery]);

  return (
    <main className="container mx-auto px-4 py-8 space-y-8">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl p-8 md:p-12"
      >
        <div className="absolute inset-0 gradient-bg opacity-90" />
        <div className="relative z-10 max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-white"
          >
            Next-Gen Gaming Items
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-white/90 mb-6"
          >
            Trade legendary weapons, rare armor, and epic cosmetics. Join thousands of gamers in the ultimate marketplace.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl bg-white text-primary font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            Explore Items
          </motion.button>
        </div>
      </motion.section>

      {/* Category Filter */}
      <section>
        <h3 className="text-2xl font-bold mb-4">Browse by Category</h3>
        <CategoryFilter
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </section>

      {/* Items Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold">
            {searchQuery ? `Search results for "${searchQuery}"` : selectedCategory === "all" ? "All Items" : selectedCategory}
          </h3>
          <span className="text-muted-foreground">
            {filteredItems.length} items
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-xl text-muted-foreground">No items found</p>
            <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or search query</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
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
                  isFavorite={favorites.includes(item.id)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {[
          { label: "Active Traders", value: "50K+" },
          { label: "Items Traded", value: "2M+" },
          { label: "Avg. Rating", value: "4.9★" }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="p-6 rounded-2xl glass text-center"
          >
            <div className="text-4xl font-bold mb-2 text-gradient">
              {stat.value}
            </div>
            <div className="text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </motion.section>
    </main>
  );
}
