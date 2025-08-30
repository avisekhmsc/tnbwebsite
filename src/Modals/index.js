import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Star, Minus, Plus } from 'lucide-react';

export const ProductCustomizeModal = ({ product, onClose, onAddToCart }) => {
    const [customOptions, setCustomOptions] = useState({
        weight: product?.weight || '1kg',
        flavor: product?.flavor || 'Chocolate',
        quantity: 1
    });
    const weightOptions = ['0.5kg', '1kg', '1.5kg', '2kg', '2.5kg'];
    const flavorOptions = ['Chocolate', 'Vanilla', 'Strawberry', 'Red Velvet', 'Blueberry', 'Black Forest'];

    const calculatePrice = () => {
        const basePrice = parseFloat(customOptions.weight) * 500;
        return basePrice;
    };
    const handleAddToCart = () => {
        const customizedProduct = {
            ...product,
            id: `${product.id}-${Date.now()}`,
            weight: customOptions.weight,
            flavor: customOptions.flavor,
            price: calculatePrice(),
            name: `${customOptions.flavor} ${product.name.split(' ').slice(1).join(' ')}`
        };
        for (let i = 0; i < customOptions.quantity; i++) {
            onAddToCart(customizedProduct);
        }
        onClose();
    };
    if (!product) return null;
    return (
        <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", damping: 20, stiffness: 150 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
                    <div className="relative h-48">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <button onClick={onClose} className="absolute top-4 right-4 bg-white/90 rounded-full p-2 hover:bg-white transition-colors">
                            <X size={20} className="text-gray-700" />
                        </button>
                        <div className="absolute bottom-4 left-6">
                            <h2 className="text-2xl font-bold text-white font-serif">{product.name}</h2>
                            <div className="flex items-center gap-2 mt-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-white text-sm">{product.rating} ({product.reviews} reviews)</span>
                            </div>
                        </div>
                    </div>
                    <div className="p-6">
                        <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
                                <select
                                    value={customOptions.weight}
                                    onChange={(e) => setCustomOptions(prev => ({...prev, weight: e.target.value}))}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                >
                                    {weightOptions.map(weight => (
                                        <option key={weight} value={weight}>{weight}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Flavor</label>
                                <select
                                    value={customOptions.flavor}
                                    onChange={(e) => setCustomOptions(prev => ({...prev, flavor: e.target.value}))}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                >
                                    {flavorOptions.map(flavor => (
                                        <option key={flavor} value={flavor}>{flavor}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setCustomOptions(prev => ({...prev, quantity: Math.max(1, prev.quantity - 1)}))}
                                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="font-semibold text-lg w-8 text-center">{customOptions.quantity}</span>
                                    <button
                                        onClick={() => setCustomOptions(prev => ({...prev, quantity: prev.quantity + 1}))}
                                        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-500">Total Price</p>
                                <p className="text-2xl font-bold text-indigo-600">₹{(calculatePrice() * customOptions.quantity).toLocaleString()}</p>
                            </div>
                        </div>
                        <motion.button
                            onClick={handleAddToCart}
                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <ShoppingCart size={20} />
                            Add to Cart - ₹{(calculatePrice() * customOptions.quantity).toLocaleString()}
                        </motion.button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export const CustomCakeModal = ({ onClose, onAddToCart }) => {
    const [customCake, setCustomCake] = useState({
        flavor: 'Chocolate',
        weight: '1kg',
        size: '8 inch',
        customizeRemarks: ''
    });
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCustomCake(prev => ({ ...prev, [name]: value }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        const customProduct = {
            id: `custom-${Date.now()}`,
            name: `Custom ${customCake.flavor} Cake`,
            price: parseFloat(customCake.weight) * 600,
            image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            rating: 0,
            reviews: 0,
            description: customCake.customizeRemarks || "A custom-crafted cake tailored to your specifications.",
            category: 'custom',
            weight: customCake.weight,
            size: customCake.size,
            flavor: customCake.flavor
        };
        onAddToCart(customProduct);
        onClose();
    };
    return (
        <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", damping: 20, stiffness: 150 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-800 font-serif">Build Your Dream Cake</h2>
                        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                            <X size={20} className="text-gray-600" />
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="flavor" className="block text-sm font-medium text-gray-700 mb-1">Flavor</label>
                                <select name="flavor" value={customCake.flavor} onChange={handleInputChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                                    <option value="Chocolate">Chocolate</option>
                                    <option value="Vanilla">Vanilla</option>
                                    <option value="Strawberry">Strawberry</option>
                                    <option value="Red Velvet">Red Velvet</option>
                                    <option value="Blueberry">Blueberry</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">Weight</label>
                                <select name="weight" value={customCake.weight} onChange={handleInputChange} className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                                    <option value="0.5kg">0.5 kg</option>
                                    <option value="1kg">1 kg</option>
                                    <option value="1.5kg">1.5 kg</option>
                                    <option value="2kg">2 kg</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="customizeRemarks" className="block text-sm font-medium text-gray-700 mb-1">Special Instructions</label>
                            <textarea name="customizeRemarks" value={customCake.customizeRemarks} onChange={handleInputChange} rows="3" className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="Add custom message, decorations, or special requests..."></textarea>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <div className="flex justify-between items-center">
                                <span className="font-medium">Estimated Price:</span>
                                <span className="text-xl font-bold text-indigo-600">₹{(parseFloat(customCake.weight) * 600).toLocaleString()}</span>
                            </div>
                        </div>
                        <motion.button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            Add Custom Cake to Cart
                        </motion.button>
                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};