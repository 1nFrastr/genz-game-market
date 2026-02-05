import { motion } from "framer-motion";
import { Search, ShoppingCart, Heart, Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { fadeIn } from "@/lib/animations";

interface HeaderProps {
  cartCount: number;
  favoriteCount: number;
  onSearchChange: (value: string) => void;
}

export function Header({ cartCount, favoriteCount, onSearchChange }: HeaderProps) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <motion.header
      {...fadeIn}
      className="sticky top-0 z-50 glass backdrop-blur-xl border-b border-border"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                <span className="text-2xl">🎮</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gradient">GameVault</h1>
                <p className="text-xs text-muted-foreground">Next-Gen Trading</p>
              </div>
            </motion.div>
          </Link>

          {/* Search Bar - Only show on home page */}
          {isHomePage && (
            <div className="hidden md:flex flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search epic items..."
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Mobile Menu */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 rounded-lg glass"
            >
              <Menu className="w-5 h-5" />
            </motion.button>

            {/* Favorites */}
            <Link to="/favorites">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-3 rounded-xl glass hover:glow-purple transition-shadow"
              >
                <Heart className="w-5 h-5" />
                {favoriteCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-secondary text-xs flex items-center justify-center font-bold"
                  >
                    {favoriteCount}
                  </motion.span>
                )}
              </motion.button>
            </Link>

            {/* Cart */}
            <Link to="/cart">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-3 rounded-xl gradient-bg hover:shadow-lg hover:shadow-primary/50 transition-shadow"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-xs flex items-center justify-center font-bold"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Mobile Search - Only show on home page */}
        {isHomePage && (
          <div className="md:hidden mt-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search epic items..."
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
          </div>
        )}
      </div>
    </motion.header>
  );
}
