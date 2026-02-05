import { motion } from "framer-motion";
import { ShoppingCart, ArrowLeft, Trash2, Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import { type GameItem } from "@/components/GameItemCard";
import { useMemo } from "react";

interface CartProps {
  cart: string[];
  allItems: GameItem[];
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onUpdateQuantity?: (id: string, change: number) => void;
}

export function Cart({ cart, allItems, onRemoveFromCart, onClearCart, onUpdateQuantity }: CartProps) {
  // Group cart items by ID and count quantities
  const cartItems = useMemo(() => {
    const grouped = cart.reduce((acc, id) => {
      acc[id] = (acc[id] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped).map(([id, quantity]) => ({
      item: allItems.find(item => item.id === id)!,
      quantity
    })).filter(({ item }) => item);
  }, [cart, allItems]);

  const totalPrice = useMemo(() => {
    return cartItems.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0);
  }, [cartItems]);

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
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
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
                <ShoppingCart className="w-10 h-10" />
                Shopping Cart
              </h1>
              <p className="text-muted-foreground mt-2">
                {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
              </p>
            </div>
          </div>

          {cartItems.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClearCart}
              className="px-4 py-2 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
            >
              Clear Cart
            </motion.button>
          )}
        </motion.div>

        {/* Cart Content */}
        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-20"
          >
            <div className="inline-block p-8 rounded-full glass mb-6">
              <ShoppingCart className="w-20 h-20 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Your Cart is Empty</h2>
            <p className="text-muted-foreground mb-6">
              Add some epic items to your cart to get started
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
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map(({ item, quantity }, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="glass rounded-2xl p-4 flex gap-4"
                >
                  {/* Item Image */}
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg mb-1 truncate">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{item.category}</p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-bold text-gradient">
                        ${item.price}
                      </span>
                      {onUpdateQuantity && (
                        <div className="flex items-center gap-2 glass rounded-lg p-1">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            disabled={quantity === 1}
                            className="w-7 h-7 rounded-md bg-card hover:bg-primary/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
                          >
                            <Minus className="w-4 h-4" />
                          </motion.button>
                          <span className="px-3 py-0.5 min-w-[2rem] text-center font-bold text-sm">
                            {quantity}
                          </span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="w-7 h-7 rounded-md bg-card hover:bg-primary/20 transition-colors flex items-center justify-center"
                          >
                            <Plus className="w-4 h-4" />
                          </motion.button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col justify-between items-end">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => onRemoveFromCart(item.id)}
                      className="p-2 rounded-lg hover:bg-destructive/20 text-destructive transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </motion.button>
                    <span className="text-lg font-bold">
                      ${(item.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-6 h-fit sticky top-8"
            >
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (10%)</span>
                  <span>${(totalPrice * 0.1).toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-gradient">${(totalPrice * 1.1).toFixed(2)}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl gradient-bg text-white font-bold text-lg shadow-lg hover:shadow-primary/50 transition-shadow"
              >
                Proceed to Checkout
              </motion.button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Secure checkout powered by GameVault
              </p>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}
