import { motion } from "framer-motion";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function CategoryFilter({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onSelectCategory("all")}
        className={`px-6 py-3 rounded-xl font-semibold transition-all ${
          selectedCategory === "all"
            ? "gradient-bg text-white shadow-lg shadow-primary/30"
            : "bg-card border border-border hover:border-primary"
        }`}
      >
        All Items
      </motion.button>

      {categories.map((category, index) => (
        <motion.button
          key={category}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelectCategory(category)}
          className={`px-6 py-3 rounded-xl font-semibold transition-all ${
            selectedCategory === category
              ? "gradient-bg text-white shadow-lg shadow-primary/30"
              : "bg-card border border-border hover:border-primary"
          }`}
        >
          {category}
        </motion.button>
      ))}
    </div>
  );
}
