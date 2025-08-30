"use client";
import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  Star,
  Heart,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  CakeSlice,
  UtensilsCrossed,
  Sparkles,
  Award,
  Clock,
  ArrowUp,
  Quote,
  Wheat,
  Droplets,
  Egg,
  Plus,
  Minus,
  Trash2,
  CheckCircle,
  Filter,
  RotateCcw,
} from "lucide-react";
import Image from "next/image";
// Updated Google Fonts link should be added to the main HTML <head>
// <link rel="preconnect" href="https://fonts.googleapis.com">
// <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
// <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;900&family=Lora:wght@700;900&display=swap" rel="stylesheet">
// --- SAMPLE DATA (Expanded with more products, valid Unsplash images) ---
const sampleData = {
  products: [
    // Trending
    {
      id: 1,
      name: "Blueberry Cheesecake",
      price: 950,
      image:
        "https://images.unsplash.com/photo-1549122393-01369c09938e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 124,
      description:
        "A creamy, rich cheesecake on a graham cracker crust, topped with a luscious fresh blueberry compote. A timeless classic.",
      category: "trending",
      flavors: ["Vanilla", "Blueberry", "Lemon"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    {
      id: 2,
      name: "Molten Choco Lava",
      price: 450,
      image:
        "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 89,
      description:
        "A decadent chocolate cake with a warm, gooey liquid chocolate center. Served best with a scoop of vanilla ice cream.",
      category: "trending",
      flavors: ["Chocolate", "Dark Chocolate", "White Chocolate"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    {
      id: 3,
      name: "Red Velvet Romance",
      price: 850,
      image:
        "https://images.unsplash.com/photo-1616541823720-7379424b3a40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 156,
      description:
        "A stunningly moist red velvet cake layered with our signature cream cheese frosting. Love at first bite guaranteed.",
      category: "trending",
      flavors: ["Red Velvet", "Cream Cheese", "Vanilla"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    {
      id: 4,
      name: "Classic Fruit Cake",
      price: 700,
      image:
        "https://images.unsplash.com/photo-1627485801327-024f4e298549?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      reviews: 98,
      description:
        "A light and airy vanilla sponge cake adorned with a vibrant selection of seasonal fresh fruits and a light glaze.",
      category: "trending",
      flavors: ["Vanilla", "Fruit Mix", "Citrus"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    // Birthday
    {
      id: 5,
      name: "Unicorn Fantasy",
      price: 2200,
      image:
        "https://images.unsplash.com/photo-1579251847614-72d8a5d3f242?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      rating: 5.0,
      reviews: 67,
      description:
        "Make dreams come true with this magical unicorn cake, featuring pastel rainbow frosting, a golden horn, and edible sparkles.",
      category: "birthday",
      flavors: ["Rainbow", "Vanilla", "Strawberry"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    {
      id: 6,
      name: "Rich Chocolate Truffle",
      price: 1500,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 143,
      description:
        "Layers of moist chocolate sponge and silky chocolate truffle ganache. A true indulgence for any chocoholic's birthday.",
      category: "birthday",
      flavors: ["Chocolate", "Truffle", "Hazelnut"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    {
      id: 7,
      name: "Butterfly Garden",
      price: 1800,
      image:
        "https://images.unsplash.com/photo-1621323933990-3f728c1106c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 78,
      description:
        "An enchanting cake decorated with delicate, edible butterflies and floral designs. Perfect for an elegant celebration.",
      category: "birthday",
      flavors: ["Vanilla", "Floral", "Lemon"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    {
      id: 8,
      name: "Jungle Safari Adventure",
      price: 2500,
      image:
        "https://images.unsplash.com/photo-1558985228-a4ac64188390?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 92,
      description:
        "Take a walk on the wild side with this fun jungle-themed cake, complete with adorable edible animal figures.",
      category: "birthday",
      flavors: ["Chocolate", "Vanilla", "Banana"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    // Added more products for variety
    {
      id: 9,
      name: "Lemon Drizzle Delight",
      price: 800,
      image:
        "https://images.unsplash.com/photo-1622629930433-48206d1b47bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.5,
      reviews: 65,
      description:
        "A zesty lemon cake drizzled with tangy glaze, perfect for a refreshing treat.",
      category: "trending",
      flavors: ["Lemon", "Citrus", "Vanilla"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    {
      id: 10,
      name: "Strawberry Shortcake",
      price: 1200,
      image:
        "https://images.unsplash.com/photo-1562440499-16c9f547c8b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 110,
      description:
        "Layers of fluffy cake with fresh strawberries and whipped cream.",
      category: "birthday",
      flavors: ["Strawberry", "Vanilla", "Cream"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    {
      id: 11,
      name: "Caramel Pecan Pie Cake",
      price: 1400,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      reviews: 85,
      description:
        "Rich caramel and crunchy pecans in a decadent pie-inspired cake.",
      category: "trending",
      flavors: ["Caramel", "Pecan", "Vanilla"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
    {
      id: 12,
      name: "Rainbow Layer Cake",
      price: 2000,
      image:
        "https://images.unsplash.com/photo-1621303834666-33e89c3104de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 120,
      description:
        "Vibrant layers of colorful cake with buttercream frosting.",
      category: "birthday",
      flavors: ["Rainbow", "Vanilla", "Buttercream"],
      sizes: ["Small (500g)", "Medium (1kg)", "Large (2kg)"],
    },
  ],
  collections: [
    {
      name: "Celebration Cakes",
      description: "Custom Birthday Cakes for Your Special Celebrations",
      image:
        "https://images.unsplash.com/photo-1559620192-032c4bc4674e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      gradient: "from-blue-400 to-indigo-600",
      link: "/cakes/birthday",
    },
    {
      name: "Wedding Cakes",
      description: "Exquisite Wedding Cake Creations for Your Perfect Day",
      image:
        "https://images.unsplash.com/photo-1587883234162-4d514068f6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      gradient: "from-blue-400 to-cyan-600",
      link: "/cakes/wedding",
    },
    {
      name: "Anniversary Cakes",
      description: "Cherish Beautiful Memories with Anniversary Delights",
      image:
        "https://images.unsplash.com/photo-1606983340126-62ab6d7c92a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      gradient: "from-blue-400 to-teal-600",
      link: "/cakes/anniversary",
    },
  ],
  features: [
    {
      title: "Lightning Fast Delivery",
      description: "Same day delivery across the city",
      icon: <Clock size={32} />,
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Premium Quality",
      description: "Artisan crafted with finest ingredients",
      icon: <Award size={32} />,
      color: "from-blue-500 to-cyan-600",
    },
    {
      title: "Secure Payments",
      description: "100% safe and encrypted transactions",
      icon: <Sparkles size={32} />,
      color: "from-blue-500 to-teal-600",
    },
  ],
  testimonials: [
    {
      quote:
        "The Unicorn cake was the star of my daughter's birthday party! It looked magical and tasted even better. Thank you, Taste N Bite!",
      author: "Priya Sharma",
      role: "Happy Parent",
      image: "https://i.pravatar.cc/150?img=1",
    },
    {
      quote:
        "Ordered a last-minute anniversary cake and was blown away by the service and quality. The Red Velvet was divine!",
      author: "Rohan Mehra",
      role: "Loyal Customer",
      image: "https://i.pravatar.cc/150?img=2",
    },
    {
      quote:
        "Taste N Bite is my go-to for all corporate events. Their cakes are always fresh, delicious, and beautifully presented.",
      author: "Anjali Singh",
      role: "Corporate Client",
      image: "https://i.pravatar.cc/150?img=3",
    },
    {
      quote:
        "The chocolate truffle cake is pure heaven. I could eat it all day! Best bakery in town, hands down.",
      author: "Vikram Kumar",
      role: "Food Blogger",
      image: "https://i.pravatar.cc/150?img=4",
    },
  ],
  instagramPosts: [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1562440102-385a8c12f6d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      link: "https://www.instagram.com/explore/tags/cakes/",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1607478900766-efe13248b125?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      link: "https://www.instagram.com/explore/tags/birthdaycakes/",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1586985289936-a8a763a8372f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      link: "https://www.instagram.com/explore/tags/weddingcakes/",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1611252193586-48f818821434?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      link: "https://www.instagram.com/explore/tags/anniversarycakes/",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      link: "https://www.instagram.com/explore/tags/chocolatecakes/",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1626081014995-257a42194a28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      link: "https://www.instagram.com/explore/tags/fruitcakes/",
    },
    // Added more Instagram posts
    {
      id: 7,
      image:
        "https://images.unsplash.com/photo-1622629930433-48206d1b47bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      link: "https://www.instagram.com/explore/tags/lemondrizzle/",
    },
    {
      id: 8,
      image:
        "https://images.unsplash.com/photo-1562440499-16c9f547c8b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      link: "https://www.instagram.com/explore/tags/strawberryshortcake/",
    },
    {
      id: 9,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      link: "https://www.instagram.com/explore/tags/caramelpecan/",
    },
  ],
};
// --- HELPER COMPONENTS (Optimized with lazy loading hints) ---
const AnimatedText = ({ text, el: Wrapper = "h2", className, style }) => {
  const words = text.split(" ");
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.04 * i },
    }),
  };
  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
  };
  return (
    <Wrapper className={className} style={style}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        className="overflow-hidden"
      >
        {words.map((word, index) => (
          <motion.span
            key={index}
            variants={child}
            className="inline-block mr-2 md:mr-4"
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    </Wrapper>
  );
};
const FloatingElements = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(10)].map((_, i) => (  // Increased elements for more animation
      <motion.div
        key={i}
        className="absolute bg-blue-200 rounded-full opacity-30"
        animate={{
          y: [0, -100 + Math.random() * 50, 0],
          x: [0, Math.sin(i) * 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8 + i * 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          width: `${20 + i * 5}px`,
          height: `${20 + i * 5}px`,
          left: `${10 + i * 12}%`,
          top: `${20 + (i % 4) * 20}%`,
        }}
      />
    ))}
  </div>
);
const ParallaxSection = ({ children, bgImage, bgColor = "bg-gray-50" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  return (
    <section ref={ref} className={`relative overflow-hidden ${bgColor}`}>
      {bgImage && (
        <motion.div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})`, y }}
          loading="lazy"  // Added for faster loading
        />
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
};
// --- UI COMPONENTS (Enhanced with more animations, customization in modal, quantity select) ---
const ProductModal = ({ product, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedFlavor, setSelectedFlavor] = useState(product?.flavors[0]);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);
  const [adjustedPrice, setAdjustedPrice] = useState(product?.price);

  useEffect(() => {
    if (product) {
      let priceMultiplier = 1;
      if (selectedSize === "Medium (1kg)") priceMultiplier = 1.5;
      if (selectedSize === "Large (2kg)") priceMultiplier = 2;
      setAdjustedPrice(product.price * priceMultiplier);
    }
  }, [selectedSize, product]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart({ ...product, quantity, flavor: selectedFlavor, size: selectedSize, price: adjustedPrice });
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, y: 50, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 50, opacity: 0 }}
          transition={{ type: "spring", damping: 15, stiffness: 120 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden grid grid-cols-1 md:grid-cols-2 ring-1 ring-blue-200"
        >
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover min-h-[300px] transition-transform duration-500 hover:scale-105"
              loading="lazy"  // Optimized
            />
            <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 z-10">
              <Heart className="text-blue-500 w-6 h-6 hover:fill-blue-500 transition-all" />
            </div>
          </div>
          <div className="p-8 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-lg font-semibold text-gray-700">
                  {product.rating}
                </span>
                <span className="text-sm text-gray-500">
                  ({product.reviews} reviews)
                </span>
              </div>
              <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                Bestseller
              </span>
            </div>
            <h2
              className="text-4xl font-black text-gray-800 mb-4"
              style={{ fontFamily: "'Lora', serif" }}
            >
              {product.name}
            </h2>
            <p className="text-gray-600 mb-6 flex-grow">
              {product.description}
            </p>
            {/* Customization Options */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Flavor</label>
                <select
                  value={selectedFlavor}
                  onChange={(e) => setSelectedFlavor(e.target.value)}
                  className="w-full border border-blue-300 rounded-md py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
                >
                  {product.flavors.map((flavor) => (
                    <option key={flavor} value={flavor}>{flavor}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full border border-blue-300 rounded-md py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
                >
                  {product.sizes.map((size) => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 border border-gray-300 rounded-full p-1 bg-blue-50">
                <motion.button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-100"
                  whileTap={{ scale: 0.9 }}
                >
                  <Minus size={16} className="text-blue-600" />
                </motion.button>
                <span className="font-bold w-8 text-center text-blue-800">
                  {quantity}
                </span>
                <motion.button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-100"
                  whileTap={{ scale: 0.9 }}
                >
                  <Plus size={16} className="text-blue-600" />
                </motion.button>
              </div>
            </div>
            <div className="flex items-center justify-between mt-auto">
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ₹{adjustedPrice}
              </p>
              <motion.button
                onClick={handleAdd}
                className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-full py-3 px-8 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingBag size={20} /> Add to Cart
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
const ProductCard = ({ product, index, onQuickView, onAddToCart }) => (
  <motion.div
    className="bg-white rounded-3xl shadow-lg overflow-hidden group relative transform transition-all duration-500 hover:shadow-2xl ring-1 ring-blue-100"
    initial={{ opacity: 0, y: 50, rotate: -5 }}  // Added more animation
    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    whileHover={{ y: -10, scale: 1.02, rotate: 2 }}  // Enhanced hover
  >
    <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300">
      <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
        <Heart className="text-gray-400 hover:text-blue-500 w-5 h-5 cursor-pointer" />
      </motion.div>
    </div>
    <div className="relative overflow-hidden">
      <motion.img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
        loading="lazy"  // Optimized for speed
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <motion.button
          onClick={() => onQuickView(product)}
          className="bg-white/90 text-blue-600 font-bold py-2 px-6 rounded-full shadow-md opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300"
          whileHover={{ scale: 1.05, backgroundColor: "#fff" }}
          whileTap={{ scale: 0.95 }}
        >
          Quick View
        </motion.button>
      </div>
    </div>
    <div className="p-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold text-gray-700">
            {product.rating}
          </span>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">
          Trending
        </span>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
        {product.name}
      </h3>
      <div className="flex items-center justify-between">
        <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          ₹{product.price}
        </p>
        <motion.button
          onClick={() => onAddToCart(product)}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-full py-2 px-6 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          whileHover={{
            scale: 1.05,
            boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)",
          }}
          whileTap={{ scale: 0.95 }}
        >
          Add
        </motion.button>
      </div>
    </div>
  </motion.div>
);
const CartItem = ({ item, onUpdateQuantity, onRemove }) => (
  <motion.div
    layout
    transition={{ duration: 0.3 }}
    className="flex items-center gap-4 py-4 border-b border-gray-200"
  >
    <img
      src={item.image}
      alt={item.name}
      className="w-24 h-24 rounded-lg object-cover shadow-md transition-transform hover:scale-105"
      loading="lazy"
    />
    <div className="flex-grow">
      <h4 className="font-bold text-lg text-gray-800">{item.name}</h4>
      <p className="text-sm text-gray-500">Price: ₹{item.price}</p>
      <p className="text-sm text-gray-500">Flavor: {item.flavor}</p>
      <p className="text-sm text-gray-500">Size: {item.size}</p>
    </div>
    <div className="flex items-center gap-2 border border-gray-300 rounded-full p-1 bg-blue-50">
      <motion.button
        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-100"
        whileTap={{ scale: 0.9 }}
      >
        <Minus size={16} className="text-blue-600" />
      </motion.button>
      <span className="font-bold w-8 text-center text-blue-800">
        {item.quantity}
      </span>
      <motion.button
        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-blue-100"
        whileTap={{ scale: 0.9 }}
      >
        <Plus size={16} className="text-blue-600" />
      </motion.button>
    </div>
    <p className="font-bold text-lg w-24 text-right text-blue-800">
      ₹{item.price * item.quantity}
    </p>
    <motion.button
      onClick={() => onRemove(item.id)}
      className="text-gray-400 hover:text-red-500"
      whileTap={{ scale: 0.9 }}
    >
      <Trash2 size={20} />
    </motion.button>
  </motion.div>
);
// --- PAGE SECTIONS (Added more animations, optimized images) ---
const HomePage = ({ onQuickView, onAddToCart, onNavigate }) => (
  <>
    {/* Hero Section - Enhanced with more fluid animations and blue gradients */}
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center overflow-hidden pt-20">
      <FloatingElements />
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-r from-indigo-400/20 to-cyan-400/20 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <div className="container mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: -10 }}  // Added rotation animation
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <AnimatedText
            text="Sweet Perfection, Baked with Passion"
            el="h2"
            className="text-6xl md:text-8xl font-black mb-6 leading-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-clip-text text-transparent"
            style={{ fontFamily: "'Lora', serif" }}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "12rem" }}
            transition={{ duration: 1, delay: 0.8 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-8 rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed"
          >
            Discover our{" "}
            <span className="font-semibold text-blue-600">
              artisanal collection
            </span>{" "}
            of cakes and desserts, meticulously crafted to create unforgettable
            moments of pure bliss.
          </motion.p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            onClick={() => onNavigate("cakes")}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-10 rounded-full shadow-2xl relative overflow-hidden group text-lg"
            whileHover={{ scale: 1.05, y: -3, rotate: 5 }}  // Added rotation
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Explore Our Menu</span>
            <motion.div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
          <motion.button
            onClick={() => onNavigate("contact")}
            className="border-2 border-blue-600 text-blue-600 font-bold py-4 px-10 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 text-lg"
            whileHover={{ scale: 1.05, y: -3, rotate: -5 }}  // Added rotation
            whileTap={{ scale: 0.95 }}
          >
            Custom Order
          </motion.button>
        </motion.div>
      </div>
    </section>
    <ProductSection
      title="What's Trending"
      subtitle="Explore our most popular and trending cakes, fresh from the oven!"
      products={sampleData.products.filter((p) => p.category === "trending")}
      onQuickView={onQuickView}
      onAddToCart={onAddToCart}
    />
    <PhilosophySection />
    <ProductSection
      title="Birthday Specials"
      subtitle="Celebrate your special day with our delightful birthday cakes, customized just for you!"
      products={sampleData.products.filter((p) => p.category === "birthday")}
      bgColor="bg-white"
      onQuickView={onQuickView}
      onAddToCart={onAddToCart}
    />
    <BuildCakeSection onNavigate={onNavigate} />
    <CollectionsSection onNavigate={onNavigate} />
    <TestimonialsSection />
    <FeaturesSection />
    <InstagramSection />
    <NewsletterSection />
  </>
);
const ProductSection = ({
  title,
  subtitle,
  products,
  bgColor = "bg-gray-50",
  onQuickView,
  onAddToCart,
}) => (
  <section className={`py-20 ${bgColor}`}>
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}  // Added scale animation
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <AnimatedText
          text={title}
          el="h2"
          className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-clip-text text-transparent mb-4"
          style={{ fontFamily: "'Lora', serif" }}
        />
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-6 rounded-full"></div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
          {subtitle}
        </p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onQuickView={onQuickView}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
      <div className="text-center mt-16">
        <motion.button
          className="bg-gradient-to-r from-blue-600 via-indigo-700 to-blue-600 text-white font-bold py-4 px-12 rounded-full shadow-2xl relative overflow-hidden group text-lg"
          whileHover={{ scale: 1.05, y: -2, rotate: 3 }}  // Added rotation
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">Explore Full Collection</span>
          <motion.div
            className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"
            animate={{ x: [-100, 100] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.button>
      </div>
    </div>
  </section>
);
const PhilosophySection = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
      <motion.div
        className="relative"
        initial={{ opacity: 0, x: -50, rotate: -10 }}  // Added rotation
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute -top-8 -left-8 w-full h-full bg-blue-50 rounded-3xl z-0 transform -rotate-3 shadow-md"></div>
        <img
          src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
          alt="Baking process"
          className="rounded-3xl shadow-2xl relative z-10 transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </motion.div>
      <div>
        <AnimatedText
          text="Our Baking Philosophy"
          el="h2"
          className="text-5xl font-black text-gray-900 mb-6"
          style={{ fontFamily: "'Lora', serif" }}
        />
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mb-8 rounded-full"></div>
        <motion.p
          className="text-lg text-gray-600 mb-8 leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          At Taste N Bite, we believe that a cake is more than just a
          dessert—it's a centerpiece of celebration, a token of love, and a
          creator of memories. That's why we pour our hearts into every
          creation, using only the finest, locally-sourced ingredients.
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: <Wheat className="w-8 h-8 text-blue-600" />,
              title: "Finest Flour",
            },
            {
              icon: <Droplets className="w-8 h-8 text-blue-600" />,
              title: "Pure Vanilla",
            },
            {
              icon: <Egg className="w-8 h-8 text-blue-600" />,
              title: "Farm-Fresh Eggs",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-blue-50 p-6 rounded-2xl text-center shadow-md"
              initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -5 : 5 }}  // Added rotation
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.15 }}
              whileHover={{
                y: -5,
                boxShadow: "0 10px 20px rgba(59,130,246,0.1)",
              }}
            >
              <div className="mb-3 inline-block">{item.icon}</div>
              <h4 className="font-bold text-gray-800">{item.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
const BuildCakeSection = ({ onNavigate }) => {
  const steps = [
    {
      icon: <CakeSlice size={40} className="text-white" />,
      title: "Choose Your Base",
      description:
        "Select from classic vanilla, rich chocolate, red velvet, and more.",
    },
    {
      icon: <UtensilsCrossed size={40} className="text-white" />,
      title: "Pick a Filling",
      description:
        "Add a delicious layer of fruit compote, chocolate ganache, or salted caramel.",
    },
    {
      icon: <Sparkles size={40} className="text-white" />,
      title: "Select Frosting",
      description:
        "Cover your creation with buttercream, cream cheese, or fondant.",
    },
    {
      icon: <Award size={40} className="text-white" />,
      title: "Add Toppings",
      description:
        "Finish with sprinkles, fresh fruits, custom messages, or edible flowers.",
    },
  ];
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="container mx-auto px-6 text-center">
        <AnimatedText
          text="Build Your Dream Cake"
          el="h2"
          className="text-5xl md:text-6xl font-black text-gray-900 mb-6"
          style={{ fontFamily: "'Lora', serif" }}
        />
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-6 rounded-full"></div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-16 font-light">
          Have a specific vision? Let's bring it to life! Customize your cake in
          four simple steps for a truly personal touch.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 ring-1 ring-blue-100"
              initial={{ opacity: 0, y: 50, rotate: index * 5 - 10 }}  // Added rotation per step
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10, rotate: 3 }}  // Enhanced hover
            >
              <div className="absolute top-0 right-8 text-8xl font-black text-gray-100/80 group-hover:text-blue-100 transition-colors">
                0{index + 1}
              </div>
              <motion.div
                className="relative z-10 bg-gradient-to-r from-blue-500 to-indigo-500 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:rotate-6 transition-transform"
                whileHover={{ scale: 1.1 }}
              >
                {step.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-16">
          <motion.button
            onClick={() => onNavigate("contact")}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-12 rounded-full shadow-2xl relative overflow-hidden group text-lg"
            whileHover={{ scale: 1.05, y: -3, rotate: -3 }}  // Added rotation
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Start Customizing Now</span>
            <motion.div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};
const CollectionsSection = ({ onNavigate }) => (
  <section className="py-24 bg-gray-900 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}  // Added scale
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <AnimatedText
          text="Curated Collections"
          el="h2"
          className="text-5xl md:text-6xl font-black text-white mb-6"
          style={{ fontFamily: "'Lora', serif" }}
        />
        <div className="w-32 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 mx-auto mb-6 rounded-full"></div>
      </motion.div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {sampleData.collections.map((collection, index) => (
          <motion.div
            key={index}
            className="group relative overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-blue-100"
            initial={{ opacity: 0, y: 50, rotate: index * 5 - 5 }}  // Added rotation
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ y: -10, scale: 1.02, rotate: 2 }}
          >
            <div className="relative h-64 overflow-hidden">
              <motion.img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${collection.gradient} opacity-60 group-hover:opacity-40 transition-opacity duration-300`}
              ></div>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
            <div className="p-8 relative">
              <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                {collection.name}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {collection.description}
              </p>
              <motion.a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(collection.link);
                }}
                className="inline-flex items-center font-bold text-blue-600 hover:text-blue-800 group/link"
                whileHover={{ x: 5 }}
              >
                Explore Collection{" "}
                <ChevronRight className="ml-2 w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
const TestimonialsSection = () => (
  <ParallaxSection bgImage="https://images.unsplash.com/photo-1551845485-0359b07670b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1500&q=80">
    <div className="bg-black/50 py-24">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <AnimatedText
            text="Loved by Thousands"
            el="h2"
            className="text-5xl md:text-6xl font-black text-white mb-6"
            style={{ fontFamily: "'Lora', serif" }}
          />
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 mx-auto mb-16 rounded-full"></div>
        </motion.div>
        <motion.div
          className="flex gap-8 cursor-grab"
          drag="x"
          dragConstraints={{
            left: -100 * (sampleData.testimonials.length - 2),
            right: 0,
          }}
          whileTap={{ cursor: "grabbing" }}
        >
          {sampleData.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-left min-w-[300px] md:min-w-[400px] shadow-lg border border-white/20"
              initial={{ opacity: 0, y: 50, rotate: index % 2 === 0 ? -10 : 10 }}  // Added rotation
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.05, rotate: 5 }}  // Enhanced hover
            >
              <Quote className="text-blue-300 w-12 h-12 mb-4 transform -scale-x-100" />
              <p className="text-white text-lg mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-14 h-14 rounded-full mr-4 border-2 border-blue-300"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold text-white text-xl">
                    {testimonial.author}
                  </h4>
                  <p className="text-blue-200">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </ParallaxSection>
);
const FeaturesSection = () => (
  <section className="py-24 bg-gradient-to-b from-blue-50 to-white relative">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}  // Added scale
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <AnimatedText
          text="Why Choose Us?"
          el="h2"
          className="text-5xl md:text-6xl font-black text-gray-900 mb-6"
          style={{ fontFamily: "'Lora', serif" }}
        />
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full"></div>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {sampleData.features.map((feature, index) => (
          <motion.div
            key={index}
            className="group text-center relative"
            initial={{ opacity: 0, y: 50, rotate: index * 10 - 10 }}  // Added rotation
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ y: -10, rotate: 5 }}  // Enhanced
          >
            <motion.div
              className={`relative mx-auto w-20 h-20 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-6 group-hover:rotate-6 transition-transform duration-300`}
              whileHover={{ scale: 1.1, rotate: 12 }}
            >
              {feature.icon}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
              {feature.title}
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
const InstagramSection = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-6 text-center">
      <AnimatedText
        text="Follow Our Sweet Journey"
        el="h2"
        className="text-5xl md:text-6xl font-black text-gray-900 mb-6"
        style={{ fontFamily: "'Lora', serif" }}
      />
      <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-6 rounded-full"></div>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light mb-12">
        Get a glimpse of our latest creations, behind-the-scenes magic, and
        happy customer moments on our Instagram.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
        {sampleData.instagramPosts.map((post, index) => (
          <motion.a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            key={post.id}
            className="group relative overflow-hidden rounded-2xl aspect-square block shadow-md"
            initial={{ opacity: 0, scale: 0.8, rotate: index * 5 - 20 }}  // Added rotation
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, zIndex: 10, rotate: 3 }}
          >
            <img
              src={post.image}
              alt="Instagram post"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44c0-.795-.645-1.44-1.441-1.44z" />
              </svg>
            </div>
          </motion.a>
        ))}
      </div>
      <motion.a
        href="https://www.instagram.com/explore/tags/tastenbite/"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-to-r from-blue-500 to-indigo-400 text-white font-bold py-4 px-12 rounded-full shadow-2xl relative overflow-hidden group text-lg"
        whileHover={{ scale: 1.05, y: -3, rotate: -5 }}  // Added rotation
        whileTap={{ scale: 0.95 }}
      >
        Follow @tastenbite
      </motion.a>
    </div>
  </section>
);
const NewsletterSection = () => (
  <section className="py-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 relative overflow-hidden">
    <div className="container mx-auto px-6 text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}  // Added scale
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <AnimatedText
          text="Stay Updated with Sweet Deals"
          el="h3"
          className="text-4xl md:text-5xl font-black text-white mb-4"
          style={{ fontFamily: "'Lora', serif" }}
        />
        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
          Subscribe to our newsletter and be the first to know about new
          flavors, exclusive offers, and seasonal specials.
        </p>
        <motion.form
          className="max-w-md mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-2 flex ring-1 ring-blue-200"
          whileHover={{ scale: 1.02, rotate: 2 }}  // Added rotation
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-transparent text-white placeholder-blue-200 px-4 py-3 outline-none text-lg"
            required
          />
          <motion.button
            type="submit"
            className="bg-white text-blue-600 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Subscribe
          </motion.button>
        </motion.form>
      </motion.div>
    </div>
  </section>
);
const CartPage = ({
  cart,
  onUpdateQuantity,
  onRemove,
  onNavigate,
  onCheckout,
}) => {
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerDetails((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (
      customerDetails.name &&
      customerDetails.email &&
      customerDetails.address
    ) {
      console.log("Order placed:", { customerDetails, cart });
      onCheckout();
    } else {
      alert("Please fill in all required fields.");
    }
  };
  const { subtotal, tax, total } = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [cart]);
  if (cart.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="container mx-auto px-6 py-24 text-center"
      >
        <ShoppingBag size={80} className="mx-auto text-blue-300 mb-6" />
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Your Cart is Empty
        </h2>
        <p className="text-gray-600 mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <motion.button
          onClick={() => onNavigate("home")}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-8 rounded-full shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Continue Shopping
        </motion.button>
      </motion.div>
    );
  }
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-6 py-24"
    >
      <AnimatedText
        text="Your Shopping Cart"
        el="h1"
        className="text-5xl font-black text-gray-800 mb-12 text-center"
        style={{ fontFamily: "'Lora', serif" }}
      />
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-lg ring-1 ring-blue-100">
          <h2 className="text-2xl font-bold border-b pb-4 mb-4 text-blue-800">
            Order Summary ({cart.reduce((sum, item) => sum + item.quantity, 0)}{" "}
            items)
          </h2>
          <AnimatePresence>
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemove}
              />
            ))}
          </AnimatePresence>
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-2xl shadow-lg sticky top-28 ring-1 ring-blue-100">
            <h2 className="text-2xl font-bold border-b pb-4 mb-4 text-blue-800">
              Billing Details
            </h2>
            <form onSubmit={handleSubmitOrder}>
              <div className="space-y-4 mb-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={customerDetails.name}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-blue-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={customerDetails.email}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-blue-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={customerDetails.phone}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-blue-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Delivery Address
                  </label>
                  <textarea
                    name="address"
                    id="address"
                    rows="3"
                    required
                    value={customerDetails.address}
                    onChange={handleInputChange}
                    className="mt-1 block w-full border border-blue-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  ></textarea>
                </div>
              </div>
              <div className="space-y-2 border-t pt-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <p>Subtotal</p>
                  <p>₹{subtotal.toFixed(2)}</p>
                </div>
                <div className="flex justify-between text-gray-600">
                  <p>Taxes (5%)</p>
                  <p>₹{tax.toFixed(2)}</p>
                </div>
                <div className="flex justify-between font-bold text-xl text-blue-800">
                  <p>Total</p>
                  <p>₹{total.toFixed(2)}</p>
                </div>
              </div>
              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 rounded-full shadow-lg text-lg"
                whileHover={{ scale: 1.05, rotate: 3 }}  // Added rotation
                whileTap={{ scale: 0.95 }}
              >
                Place Order
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
const OrderConfirmationPage = ({ onNavigate }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, scale: 0.8 }}  // Added scale
    animate={{ opacity: 1, y: 0, scale: 1 }}
    className="container mx-auto px-6 py-32 text-center"
  >
    <CheckCircle size={100} className="mx-auto text-blue-500 mb-8" />
    <h1
      className="text-5xl font-black text-gray-800 mb-4"
      style={{ fontFamily: "'Lora', serif" }}
    >
      Thank You For Your Order!
    </h1>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
      Your order has been placed successfully. A confirmation email has been
      sent to you. We're already busy baking your delicious treats!
    </p>
    <motion.button
      onClick={() => onNavigate("home")}
      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-12 rounded-full shadow-lg text-lg"
      whileHover={{ scale: 1.05, rotate: -3 }}  // Added rotation
      whileTap={{ scale: 0.95 }}
    >
      Continue Shopping
    </motion.button>
  </motion.div>
);
// Updated CakesPage with Filter Option
const CakesPage = ({ onQuickView, onAddToCart }) => {
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPrice, setFilterPrice] = useState("all");
  const filteredProducts = sampleData.products.filter((product) => {
    let categoryMatch = filterCategory === "all" || product.category === filterCategory;
    let priceMatch = true;
    if (filterPrice === "low") priceMatch = product.price < 1000;
    if (filterPrice === "medium") priceMatch = product.price >= 1000 && product.price < 2000;
    if (filterPrice === "high") priceMatch = product.price >= 2000;
    return categoryMatch && priceMatch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-6 py-24"
    >
      <AnimatedText
        text="All Cakes"
        el="h1"
        className="text-5xl font-black text-gray-800 mb-12 text-center"
        style={{ fontFamily: "'Lora', serif" }}
      />
      {/* Filter Section */}
      <div className="flex flex-col md:flex-row justify-between mb-8 gap-4">
        <div className="flex items-center gap-2">
          <Filter size={24} className="text-blue-600" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="border border-blue-300 rounded-md py-2 px-4 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="trending">Trending</option>
            <option value="birthday">Birthday</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <RotateCcw size={24} className="text-blue-600" />
          <select
            value={filterPrice}
            onChange={(e) => setFilterPrice(e.target.value)}
            className="border border-blue-300 rounded-md py-2 px-4 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Prices</option>
            <option value="low">Under ₹1000</option>
            <option value="medium">₹1000 - ₹2000</option>
            <option value="high">Over ₹2000</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onQuickView={onQuickView}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-600 mt-8">No products match your filters.</p>
      )}
    </motion.div>
  );
};
const AboutPage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="container mx-auto px-6 py-24"
  >
    <AnimatedText
      text="About Taste N Bite"
      el="h1"
      className="text-5xl font-black text-gray-800 mb-12 text-center"
      style={{ fontFamily: "'Lora', serif" }}
    />
    <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
      Taste N Bite is a family-owned bakery dedicated to creating the finest
      cakes using premium ingredients. Established in 2010, we've been
      sweetening life's moments for over a decade.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <img
        src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        alt="Our Bakery"
        className="rounded-3xl shadow-lg"
        loading="lazy"
      />
      <div className="flex flex-col justify-center">
        <h2 className="text-3xl font-bold mb-4">Our Story</h2>
        <p className="text-gray-600">
          From humble beginnings in a small kitchen to a beloved local bakery,
          our passion for baking has grown with every cake we create.
        </p>
      </div>
    </div>
  </motion.div>
);
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message!");
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-6 py-24"
    >
      <AnimatedText
        text="Contact Us"
        el="h1"
        className="text-5xl font-black text-gray-800 mb-12 text-center"
        style={{ fontFamily: "'Lora', serif" }}
      />
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-blue-300 rounded-md py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-blue-300 rounded-md py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-blue-300 rounded-md py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
            ></textarea>
            <motion.button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-8 rounded-full shadow-lg"
              whileHover={{ scale: 1.05, rotate: 3 }}  // Added rotation
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Location</h2>
          <p className="text-gray-600 mb-4">
            123 Bakery Lane, Food City, India
          </p>
          <p className="text-gray-600 mb-4">Phone: +91-1234567890</p>
          <p className="text-gray-600 mb-4">Email: support@tastenbite.com</p>
        </div>
      </div>
    </motion.div>
  );
};
// --- MAIN APP ---
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");
  const [cart, setCart] = useState([]);
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("tasteNBiteCart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error("Failed to load cart from localStorage", error);
    }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("tasteNBiteCart", JSON.stringify(cart));
    } catch (error) {
      console.error("Failed to save cart to localStorage", error);
    }
  }, [cart]);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);  // Reduced loading time for faster feel
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    window.scrollTo(0, 0);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [currentPage]);
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id && item.flavor === product.flavor && item.size === product.size);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id && item.flavor === product.flavor && item.size === product.size
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      } else {
        return [...prevCart, { ...product }];
      }
    });
    setSelectedProduct(null);
  };
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };
  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };
  const handleCheckout = () => {
    setCart([]);
    setCurrentPage("confirmation");
  };
  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);
  const navLinks = [
    { name: "Home", page: "home" },
    { name: "Cakes", page: "cakes" },
    { name: "About Us", page: "about" },
    { name: "Contact", page: "contact" },
  ];
  const handleNavigate = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };
  const MobileMenu = () => (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: "-100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "-100%" }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed top-0 left-0 w-full h-full bg-white z-50 p-6 md:hidden"
        >
          <div className="flex justify-between items-center mb-12">
            <h1
              className="text-3xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
              style={{ fontFamily: "'Lora', serif" }}
            >
              Taste N Bite
            </h1>
            <motion.button
              onClick={() => setIsMenuOpen(false)}
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={28} className="text-gray-700" />
            </motion.button>
          </div>
          <nav className="flex flex-col space-y-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(link.page);
                }}
                className="text-2xl font-semibold text-gray-700 hover:text-blue-600 transition-colors"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {link.name}
              </motion.a>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
  const PageLoader = () => (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 bg-blue-50 z-[100] flex flex-col items-center justify-center"
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Image src="/tnb4.png" alt="Taste N Bite" width={60} height={40} />
          </motion.div>
          <motion.h1
            className="text-4xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mt-6"
            style={{ fontFamily: "'Lora', serif" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            Taste N Bite
          </motion.h1>
          <motion.div
            className="absolute bottom-10 w-48 h-1 bg-gray-200 rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.9 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
  if (isLoading) {
    return <PageLoader />;
  }
  return (
    <div
      className="bg-gray-50 font-sans overflow-x-hidden"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
      <motion.header
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrollY > 50
            ? "bg-white/80 backdrop-blur-xl shadow-md"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Image src="/tnb4.png" alt="Taste N Bite" width={60} height={40} />
          <nav className="hidden md:flex space-x-10">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(link.page);
                }}
                className="relative text-gray-700 hover:text-blue-600 transition-all duration-300 font-semibold text-lg group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300"></span>
              </motion.a>
            ))}
          </nav>
          <div className="flex items-center space-x-6">
            <motion.div
              className="relative hidden md:block"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Search className="text-gray-600 cursor-pointer hover:text-blue-600 transition-colors w-6 h-6" />
            </motion.div>
            <motion.div
              onClick={() => handleNavigate("cart")}
              className="relative hidden md:block"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ShoppingBag className="text-gray-600 cursor-pointer hover:text-blue-600 transition-colors w-6 h-6" />
              {totalCartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalCartItems}
                </span>
              )}
            </motion.div>
            <motion.div
              className="relative hidden md:block"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <User className="text-gray-600 cursor-pointer hover:text-blue-600 transition-colors w-6 h-6" />
            </motion.div>
            <motion.button
              className="md:hidden"
              onClick={() => setIsMenuOpen(true)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Menu className="text-gray-600 w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </motion.header>
      <MobileMenu />
      <main>
        <AnimatePresence mode="wait">
          {currentPage === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomePage
                onQuickView={setSelectedProduct}
                onAddToCart={handleAddToCart}
                onNavigate={handleNavigate}
              />
            </motion.div>
          )}
          {currentPage === "cart" && (
            <motion.div
              key="cart"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CartPage
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemoveFromCart}
                onNavigate={handleNavigate}
                onCheckout={handleCheckout}
              />
            </motion.div>
          )}
          {currentPage === "confirmation" && (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <OrderConfirmationPage onNavigate={handleNavigate} />
            </motion.div>
          )}
          {currentPage === "cakes" && (
            <motion.div
              key="cakes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CakesPage
                onQuickView={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            </motion.div>
          )}
          {currentPage === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AboutPage />
            </motion.div>
          )}
          {currentPage === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ContactPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <footer className="bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="col-span-1">
              <h2
                className="text-3xl font-black bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-6"
                style={{ fontFamily: "'Lora', serif" }}
              >
                Taste N Bite
              </h2>
              <div className="space-y-4">
                <p className="text-gray-400">
                  Crafting sweet memories, one cake at a time. The finest
                  ingredients for the most memorable moments.
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-white mb-6 text-xl">Site Map</h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(link.page);
                      }}
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-6 text-xl">Contact Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail size={20} className="text-blue-400 mt-1" />
                  <a
                    href="mailto:support@tastenbite.com"
                    className="text-gray-400 hover:text-white"
                  >
                    support@tastenbite.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={20} className="text-blue-400 mt-1" />
                  <a
                    href="tel:+911234567890"
                    className="text-gray-400 hover:text-white"
                  >
                    +91-1234567890
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="text-blue-400 mt-1" />
                  <span className="text-gray-400">
                    123 Bakery Lane, Food City
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-6 text-xl">Follow Us</h3>
              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  {
                    href: "https://www.instagram.com/explore/tags/tastenbite/",
                    icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44c0-.795-.645-1.44-1.441-1.44z",
                    color: "hover:text-pink-400",
                  },
                  {
                    href: "https://twitter.com",
                    icon: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.791 4.649-.69.188-1.432.23-2.166.084.616 1.924 2.396 3.217 4.504 3.255-1.791 1.4-4.036 2.224-6.46 2.224-.42 0-.835-.025-1.243-.073 2.298 1.474 5.021 2.338 7.954 2.338 9.617 0 14.935-7.978 14.58-14.935 1.022-.733 1.902-1.637 2.604-2.702z",
                    color: "hover:text-blue-400",
                  },
                  {
                    href: "https://facebook.com",
                    icon: "M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z",
                    color: "hover:text-blue-500",
                  },
                ].map((social, index) => (
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={index}
                    className={`w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 hover:shadow-lg`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d={social.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()}{" "}
              <span className="font-semibold text-blue-400">Taste N Bite</span>.
              All Rights Reserved. Made with ❤️ in India.
            </p>
          </div>
        </div>
      </footer>
      <AnimatePresence>
        {scrollY > 300 && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-8 right-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-50"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1, rotate: -15 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}