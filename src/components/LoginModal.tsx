import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMail, FiLock, FiUser, FiCalendar, FiLoader } from 'react-icons/fi';

const LoginModal: React.FC<any> = ({ isModalOpen, setIsModalOpen, handleLogin }) => {
    const [activeTab, setActiveTab] = useState('login');
    const [loading, setLoading] = useState(false);

    const tabVariants = {
        hidden: { opacity: 0, x: activeTab === 'login' ? -20 : 20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' }},
        exit: { opacity: 0, x: activeTab === 'login' ? 20 : -20, transition: { duration: 0.2 }}
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();

        // LOADING START
        setLoading(true);

        setTimeout(() => {
            setLoading(false);

            if (activeTab === 'register') {
                // Registration succeeded → auto-login
                handleLogin();
            } else {
                // Login succeeded
                handleLogin();
            }
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isModalOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                        onClick={() => !loading && setIsModalOpen(false)}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-bold text-white">
                                    {activeTab === "login" ? "Welcome Back" : "Create an Account"}
                                </h2>

                                {!loading && (
                                    <motion.button
                                        onClick={() => setIsModalOpen(false)}
                                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <FiX className="text-white text-xl" />
                                    </motion.button>
                                )}
                            </div>

                            {/* Tabs */}
                            <div className="flex gap-2 mt-4">
                                <motion.button
                                    onClick={() => !loading && setActiveTab('login')}
                                    className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm relative ${
                                        activeTab === 'login'
                                            ? 'text-white'
                                            : 'text-white/60 hover:text-white/80'
                                    }`}
                                >
                                    {activeTab === 'login' && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 bg-white/20 rounded-lg"
                                        />
                                    )}
                                    <span className="relative z-10">Login</span>
                                </motion.button>

                                <motion.button
                                    onClick={() => !loading && setActiveTab('register')}
                                    className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm relative ${
                                        activeTab === 'register'
                                            ? 'text-white'
                                            : 'text-white/60 hover:text-white/80'
                                    }`}
                                >
                                    {activeTab === 'register' && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 bg-white/20 rounded-lg"
                                        />
                                    )}
                                    <span className="relative z-10">Register</span>
                                </motion.button>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="p-6">
                            <AnimatePresence mode="wait">
                                {activeTab === 'login' ? (
                                    <motion.form
                                        key="login"
                                        variants={tabVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        onSubmit={handleSubmit}
                                        className="space-y-4"
                                    >
                                        {/* Email/Phone */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email or Phone
                                            </label>
                                            <div className="relative">
                                                <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input
                                                    disabled={loading}
                                                    type="text"
                                                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                                    placeholder="you@example.com"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Password */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Password
                                            </label>
                                            <div className="relative">
                                                <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input
                                                    disabled={loading}
                                                    type="password"
                                                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                                    placeholder="••••••••"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Submit */}
                                        <motion.button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-md flex justify-center items-center"
                                        >
                                            {loading ? (
                                                <FiLoader className="animate-spin text-xl" />
                                            ) : (
                                                "Login"
                                            )}
                                        </motion.button>
                                    </motion.form>
                                ) : (
                                    <motion.form
                                        key="register"
                                        variants={tabVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        onSubmit={handleSubmit}
                                        className="space-y-4"
                                    >
                                        {/* Full Name */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Full Name
                                            </label>
                                            <div className="relative">
                                                <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input
                                                    disabled={loading}
                                                    type="text"
                                                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                                    placeholder="John Doe"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Contact */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email or Phone
                                            </label>
                                            <div className="relative">
                                                <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input
                                                    disabled={loading}
                                                    type="text"
                                                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                                    placeholder="you@example.com"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Password */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Password
                                            </label>
                                            <div className="relative">
                                                <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                <input
                                                    disabled={loading}
                                                    type="password"
                                                    className="w-full pl-10 pr-4 py-3 border rounded-lg"
                                                    placeholder="••••••••"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Category + Age */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                                    Category
                                                </label>
                                                <select
                                                    disabled={loading}
                                                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                                    required
                                                >
                                                    <option value="">Select...</option>
                                                    <option value="employed">Employed</option>
                                                    <option value="unemployed">Unemployed</option>
                                                    <option value="student">Student</option>
                                                    <option value="freelancer">Freelancer</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                                    Age
                                                </label>
                                                <div className="relative">
                                                    <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                                    <input
                                                        disabled={loading}
                                                        type="number"
                                                        min="18"
                                                        max="100"
                                                        className="w-full pl-10 pr-4 py-3 border rounded-lg"
                                                        placeholder="25"
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Gender */}
                                        <div>
                                            <label className="text-sm font-medium text-gray-700 mb-2 block">
                                                Gender
                                            </label>
                                            <select
                                                disabled={loading}
                                                className="w-full px-4 py-3 border rounded-lg"
                                                required
                                            >
                                                <option value="">Select...</option>
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>

                                        {/* Submit */}
                                        <motion.button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold shadow-md flex justify-center items-center"
                                        >
                                            {loading ? (
                                                <FiLoader className="animate-spin text-xl" />
                                            ) : (
                                                "Create Account"
                                            )}
                                        </motion.button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default LoginModal;
