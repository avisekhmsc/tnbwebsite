"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, User, Menu, X, Star, Heart, Phone, Mail, MapPin, ChevronRight, CakeSlice, UtensilsCrossed } from 'lucide-react';

// Sample Data (replace with your actual data)
const trendingProducts = [
  { id: 1, name: "Blueberry Cheesecake", price: "950", image: "https://placehold.co/300x300/E2E8F0/4A5568?text=Cheesecake" },
  { id: 2, name: "Choco Lava Cake", price: "450", image: "https://placehold.co/300x300/E2E8F0/4A5568?text=Lava+Cake" },
  { id: 3, name: "Red Velvet Delight", price: "850", image: "https://placehold.co/300x300/E2E8F0/4A5568?text=Red+Velvet" },
  { id: 4, name: "Classic Fruit Cake", price: "700", image: "https://placehold.co/300x300/E2E8F0/4A5568?text=Fruit+Cake" },
];

const birthdayCakes = [
  { id: 5, name: "Unicorn Fantasy", price: "2200", image: "https://placehold.co/300x300/E2E8F0/4A5568?text=Unicorn+Cake" },
  { id: 6, name: "Chocolate Truffle", price: "1500", image: "https://placehold.co/300x300/E2E8F0/4A5568?text=Truffle+Cake" },
  { id: 7, name: "Butterfly Garden", price: "1800", image: "https://placehold.co/300x300/E2E8F0/4A5568?text=Butterfly+Cake" },
  { id: 8, name: "Jungle Safari", price: "2500", image: "https://placehold.co/300x300/E2E8F0/4A5568?text=Jungle+Cake" },
];

const collections = [
    { name: 'Celebration Cakes', description: 'Custom Birthday Cakes for Your Celebrations', image: 'https://placehold.co/400x300/BFDBFE/1E3A8A?text=Celebration' },
    { name: 'Wedding Cakes', description: 'Exquisite Wedding Cake Creations Await You.', image: 'https://placehold.co/400x300/BFDBFE/1E3A8A?text=Wedding' },
    { name: 'Anniversary Cakes', description: 'Cherish Memories with Anniversary Cake Delights', image: 'https://placehold.co/400x300/BFDBFE/1E3A8A?text=Anniversary' },
];

const features = [
    { title: "Fast & Easy Payments", description: "Safest payment options", icon: <CakeSlice size={32} /> },
    { title: "Premium Quality", description: "Luxury you can trust", icon: <Star size={32} /> },
    { title: "Efficient Delivery", description: "Seamless and reliable", icon: <UtensilsCrossed size={32} /> },
];

// Reusable Components
const ProductCard = ({ product }) => (
    <motion.div
        className="bg-white rounded-lg shadow-md overflow-hidden group relative"
        whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
        transition={{ duration: 0.3 }}
    >
        <div className="absolute top-2 right-2 bg-white rounded-full p-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            <Heart className="text-gray-400 hover:text-red-500" />
        </div>
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
        <div className="p-4 text-center">
            <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
            <p className="text-blue-600 font-bold mt-2">₹{product.price}</p>
            <motion.button
                className="mt-4 w-full bg-white text-blue-600 border-2 border-blue-600 rounded-full py-2 px-4 font-semibold transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                Add to Cart
            </motion.button>
        </div>
    </motion.div>
);

const ProductSection = ({ title, subtitle, products }) => (
    <section className="py-16">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
        >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">{title}</h2>
            <p className="text-gray-600 mt-2">{subtitle}</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
        <div className="text-center mt-12">
            <motion.button 
                className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                Shop Now!
            </motion.button>
        </div>
    </section>
);


// Main App Component
export default function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = ["Home", "Cakes", "About Us", "Contact"];

    const MobileMenu = () => (
        <AnimatePresence>
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, x: "-100%" }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: "-100%" }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="fixed top-0 left-0 w-full h-full bg-white z-50 p-6 md:hidden"
                >
                    <div className="flex justify-between items-center">
                         <h1 className="text-2xl font-bold text-blue-600">Taste N Bite</h1>
                        <button onClick={() => setIsMenuOpen(false)}>
                            <X size={28} className="text-gray-700" />
                        </button>
                    </div>
                    <nav className="mt-12 flex flex-col space-y-6">
                        {navLinks.map(link => (
                            <a key={link} href="#" className="text-xl text-gray-700 hover:text-blue-600 transition-colors">{link}</a>
                        ))}
                    </nav>
                </motion.div>
            )}
        </AnimatePresence>
    );
    
    return (
        <div className="bg-gray-50 font-sans">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-40">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-blue-600">Taste N Bite</h1>
                    <nav className="hidden md:flex space-x-8">
                        {navLinks.map(link => (
                             <a key={link} href="#" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">{link}</a>
                        ))}
                    </nav>
                    <div className="flex items-center space-x-4">
                        <Search className="text-gray-600 cursor-pointer hover:text-blue-600" />
                        <ShoppingBag className="text-gray-600 cursor-pointer hover:text-blue-600" />
                        <User className="text-gray-600 cursor-pointer hover:text-blue-600" />
                        <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
                            <Menu className="text-gray-600" />
                        </button>
                    </div>
                </div>
            </header>
            
            <MobileMenu />

            <main className="container mx-auto px-6">
                {/* Hero Section */}
                 <section className="relative h-[60vh] md:h-[80vh] bg-blue-100 rounded-lg my-8 flex items-center justify-center overflow-hidden">
                    <div className="text-center z-10 p-4">
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="text-4xl md:text-6xl font-extrabold text-blue-900"
                        >
                            Sweet Moments, Baked Fresh
                        </motion.h2>
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.4 }}
                            className="text-lg md:text-xl text-blue-800 mt-4 max-w-2xl mx-auto"
                        >
                            Discover our delightful range of cakes, pastries, and desserts, crafted with love and the finest ingredients.
                        </motion.p>
                        <motion.button 
                             initial={{ opacity: 0, scale: 0.8 }}
                             animate={{ opacity: 1, scale: 1 }}
                             transition={{ duration: 0.5, delay: 0.6 }}
                             whileHover={{ scale: 1.05 }}
                             whileTap={{ scale: 0.95 }}
                             className="mt-8 bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
                        >
                            Explore Our Menu
                        </motion.button>
                    </div>
                     <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-20" style={{backgroundImage: "url('https://placehold.co/1200x600/BFDBFE/1E3A8A?text=Bakery+Pattern')"}}></div>
                </section>
                
                {/* What's Trending Section */}
                <ProductSection 
                    title="What's Trending"
                    subtitle="Explore our most popular and trending cakes, fresh from the oven!"
                    products={trendingProducts}
                />

                {/* Birthday Cakes Section */}
                 <ProductSection 
                    title="Birthday Cakes"
                    subtitle="Celebrate your special day with our delightful birthday cakes, customized just for you!"
                    products={birthdayCakes}
                />

                {/* Curated Collections Section */}
                <section className="py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-10"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Shop Our Curated Collections Today!</h2>
                        <p className="text-gray-600 mt-2">Explore timeless favorites crafted with traditional recipes and flavors, perfect for any occasion.</p>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {collections.map((collection, index) => (
                           <motion.div 
                                key={index}
                                className="bg-blue-50 rounded-lg p-6 flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-shadow duration-300"
                                whileHover={{ y: -5 }}
                            >
                                <img src={collection.image} alt={collection.name} className="w-48 h-auto rounded-full mb-4 object-cover -mt-16 border-4 border-white shadow-lg"/>
                                <h3 className="text-xl font-bold text-gray-800">{collection.name}</h3>
                                <p className="text-gray-600 my-2 flex-grow">{collection.description}</p>
                                <a href="#" className="mt-4 font-semibold text-blue-600 hover:text-blue-800 flex items-center">
                                    Explore Now <ChevronRight className="ml-1" size={18}/>
                                </a>
                           </motion.div>
                        ))}
                    </div>
                </section>

                 {/* Features Section */}
                <section className="py-16 bg-white rounded-lg my-8">
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                         {features.map((feature, index) => (
                             <motion.div 
                                 key={index}
                                 className="flex flex-col items-center"
                                 initial={{ opacity: 0, y: 20 }}
                                 whileInView={{ opacity: 1, y: 0 }}
                                 viewport={{ once: true, amount: 0.3 }}
                                 transition={{ duration: 0.5, delay: index * 0.2 }}
                            >
                                 <div className="bg-blue-100 text-blue-600 rounded-full p-4 mb-4">
                                     {feature.icon}
                                 </div>
                                 <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
                                 <p className="text-gray-600 mt-1">{feature.description}</p>
                             </motion.div>
                         ))}
                     </div>
                 </section>

            </main>
            
            {/* Footer */}
            <footer className="bg-gray-100 text-gray-600">
                <div className="container mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* Company Info */}
                        <div className="col-span-1 md:col-span-1">
                            <h2 className="text-2xl font-bold text-blue-600 mb-4">Taste N Bite</h2>
                            <ul className="space-y-3">
                                <li className="flex items-center"><Phone size={16} className="mr-3 text-blue-500" /> +91-1234567890 (9AM-9PM)</li>
                                <li className="flex items-center"><Mail size={16} className="mr-3 text-blue-500" /> support@tastenbite.com</li>
                                <li className="flex items-center"><MapPin size={16} className="mr-3 text-blue-500" /> 123 Bakery Lane, Food City</li>
                            </ul>
                        </div>
                        {/* Company Links */}
                        <div>
                            <h3 className="font-bold text-gray-800 mb-4">Company</h3>
                            <ul className="space-y-2">
                                {["Home", "About", "Contact Us", "Blogs", "Careers"].map(link => (
                                    <li key={link}><a href="#" className="hover:text-blue-600 transition-colors">{link}</a></li>
                                ))}
                            </ul>
                        </div>
                         {/* Useful Links */}
                        <div>
                            <h3 className="font-bold text-gray-800 mb-4">Useful Links</h3>
                            <ul className="space-y-2">
                                {["Privacy", "Terms of Use", "FAQ's", "Shipping Policy"].map(link => (
                                    <li key={link}><a href="#" className="hover:text-blue-600 transition-colors">{link}</a></li>
                                ))}
                            </ul>
                        </div>
                        {/* Social & FSSAI */}
                        <div>
                             <h3 className="font-bold text-gray-800 mb-4">Follow Us</h3>
                             <div className="flex space-x-4 mb-4">
                                 <a href="#" className="text-gray-500 hover:text-blue-600"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44c0-.795-.645-1.44-1.441-1.44z"/></svg></a>
                                 <a href="#" className="text-gray-500 hover:text-blue-600"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.298 1.634 4.212 3.791 4.649-.69.188-1.432.23-2.166.084.616 1.924 2.396 3.217 4.504 3.255-1.791 1.4-4.036 2.224-6.46 2.224-.42 0-.835-.025-1.243-.073 2.298 1.474 5.021 2.338 7.954 2.338 9.617 0 14.935-7.978 14.58-14.935 1.022-.733 1.902-1.637 2.604-2.702z"/></svg></a>
                                 <a href="#" className="text-gray-500 hover:text-blue-600"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg></a>
                             </div>
                            <img src="https://placehold.co/100x50/CBD5E1/4A5568?text=FSSAI" alt="FSSAI Logo" className="h-12" />
                             <p className="text-xs mt-2">License No: 10012345001234</p>
                        </div>
                    </div>
                    <div className="text-center border-t border-gray-200 mt-8 pt-6">
                        <p className="text-sm">&copy; 2025, Taste N Bite. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
