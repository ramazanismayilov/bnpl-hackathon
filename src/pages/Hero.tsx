import React from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiZap, FiCheckCircle, FiArrowRight, FiTrendingUp, FiCreditCard, FiCoffee, FiDollarSign, FiBriefcase, FiBook } from 'react-icons/fi';
import { HiAcademicCap, HiSparkles } from 'react-icons/hi';
import { FeatureItem, HeroProps } from '../types/hero.type';

const Hero: React.FC<HeroProps> = ({ setIsModalOpen, scrollToSection }) => {
    const features: FeatureItem[] = [
        { icon: FiShield, text: 'Safe & Secure' },
        { icon: FiZap, text: 'Instant Approval' },
        { icon: HiSparkles, text: 'Earn Rewards' }
    ];

    const categories = [
        {
            id: 'student',
            title: 'Students',
            icon: HiAcademicCap,
            color: 'from-blue-500 to-cyan-500',
            bgGradient: 'from-blue-50 to-cyan-50',
            availableCredit: '$100 – $500',
            primaryText: 'Students can safely access BNPL without a full credit history through analysis of stipend flow, academic performance, and spending patterns',
            secondaryText: 'Your GPA, certifications, and consistent monthly expenses help our AI determine a responsible and personalized credit limit.',
            illustration: {
                mainIcon: HiAcademicCap,
                elements: [
                    { icon: FiBook, label: 'Study Materials', color: 'bg-blue-100 text-blue-600' },
                    { icon: FiDollarSign, label: 'Stipend', color: 'bg-green-100 text-green-600' },
                    { icon: FiCreditCard, label: 'Student Card', color: 'bg-purple-100 text-purple-600' }
                ]
            }
        },
        {
            id: 'employed',
            title: 'Employed',
            icon: FiBriefcase,
            color: 'from-purple-500 to-pink-500',
            bgGradient: 'from-purple-50 to-pink-50',
            availableCredit: '$300 – $800',
            primaryText: 'Employed users receive instant BNPL limits based on salary stability, monthly cash flow, and disciplined spending behavior.',
            secondaryText: 'Regular income and strong financial habits can significantly increase your credit access.',
            illustration: {
                mainIcon: FiBriefcase,
                elements: [
                    { icon: FiDollarSign, label: 'Monthly Salary', color: 'bg-purple-100 text-purple-600' },
                    { icon: FiTrendingUp, label: 'Career Growth', color: 'bg-green-100 text-green-600' },
                    { icon: FiCreditCard, label: 'Pro Card', color: 'bg-pink-100 text-pink-600' }
                ]
            }
        },
        {
            id: 'freelancer',
            title: 'Freelancers',
            icon: FiCoffee,
            color: 'from-amber-500 to-orange-500',
            bgGradient: 'from-amber-50 to-orange-50',
            availableCredit: '$200 – $700',
            primaryText: 'Freelancers with irregular income can still unlock safe BNPL through AI-powered income consistency and cash-flow analysis.',
            secondaryText: 'Transaction volume, recurring client payments, and spending discipline help determine your approved limit.',
            illustration: {
                mainIcon: FiCoffee,
                elements: [
                    { icon: FiTrendingUp, label: 'Project Income', color: 'bg-amber-100 text-amber-600' },
                    { icon: FiZap, label: 'Flexible Work', color: 'bg-orange-100 text-orange-600' },
                    { icon: FiCreditCard, label: 'Freelance Card', color: 'bg-yellow-100 text-yellow-600' }
                ]
            }
        },
        {
            id: 'unemployed',
            title: 'Unemployed',
            icon: FiShield,
            color: 'from-emerald-500 to-teal-500',
            bgGradient: 'from-emerald-50 to-teal-50',
            availableCredit: '$100 – $300',
            primaryText: 'Even without active employment, you can access BNPL based on your spending discipline, transaction history, and financial behavior.',
            secondaryText: 'Responsible budgeting, low monthly expenses, and past financial consistency help improve your approval chances.',
            illustration: {
                mainIcon: FiShield,
                elements: [
                    { icon: FiDollarSign, label: 'Savings', color: 'bg-emerald-100 text-emerald-600' },
                    { icon: FiCheckCircle, label: 'Good Habits', color: 'bg-teal-100 text-teal-600' },
                    { icon: FiCreditCard, label: 'Basic Card', color: 'bg-green-100 text-green-600' }
                ]
            }
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };


    return (
        <>
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 90, 0],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute -top-1/4 -left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            rotate: [90, 0, 90],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute -bottom-1/4 -right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
                    />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-center lg:text-left"
                        >
                            {/* Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 rounded-full mb-6"
                            >
                                <HiSparkles className="text-blue-600" />
                                <span className="text-sm font-semibold text-blue-600">
                                    AI-Powered Financial Freedom
                                </span>
                            </motion.div>

                            {/* Headline */}
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
                            >
                                SmartBNPL –{' '}
                                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    AI-powered BNPL
                                </span>{' '}
                                for everyone
                            </motion.h1>

                            {/* Subheadline */}
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0"
                            >
                                Get instant safe credit limits and unlock rewards with gamification
                            </motion.p>

                            {/* Feature Pills */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="flex flex-wrap justify-center lg:justify-start gap-3 mb-10"
                            >
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ scale: 1.05 }}
                                        className="flex items-center space-x-2 px-4 py-2 bg-white rounded-full shadow-md border border-gray-100"
                                    >
                                        <feature.icon className="text-blue-600" />
                                        <span className="text-sm font-medium text-gray-700">
                                            {feature.text}
                                        </span>
                                        <FiCheckCircle className="text-green-500 text-xs" />
                                    </motion.div>
                                ))}
                            </motion.div>

                            {/* CTA Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                            >
                                <motion.button
                                    onClick={() => setIsModalOpen(true)}
                                    className="group flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span>Get Started</span>
                                    <motion.div
                                        animate={{ x: [0, 5, 0] }}
                                        transition={{ duration: 1.5, repeat: Infinity }}
                                    >
                                        <FiArrowRight className="text-lg" />
                                    </motion.div>
                                </motion.button>

                                <motion.button
                                    onClick={() => scrollToSection('how-it-works')}
                                    className="flex items-center justify-center space-x-2 px-8 py-4 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span>Learn How It Works</span>
                                    <FiTrendingUp className="text-lg" />
                                </motion.button>
                            </motion.div>

                            {/* Trust Indicators */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="mt-10 flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-500"
                            >
                                <div className="flex items-center space-x-2">
                                    <FiCheckCircle className="text-green-500" />
                                    <span>No hidden fees</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <FiCheckCircle className="text-green-500" />
                                    <span>Instant approval</span>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Right Illustration */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            className="relative"
                        >
                            {/* Main Card Illustration */}
                            <motion.div
                                animate={{
                                    y: [0, -20, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="relative z-10"
                            >
                                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                                        <div className="flex justify-between items-start mb-8">
                                            <div>
                                                <p className="text-white/80 text-sm mb-1">Available Credit</p>
                                                <p className="text-white text-3xl font-bold">$2,500</p>
                                            </div>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                            >
                                                <HiSparkles className="text-yellow-300 text-2xl" />
                                            </motion.div>
                                        </div>

                                        <div className="space-y-4 mb-6">
                                            <div className="flex justify-between items-center">
                                                <span className="text-white/80 text-sm">Credit Limit</span>
                                                <span className="text-white font-semibold">$5,000</span>
                                            </div>
                                            <div className="w-full bg-white/20 rounded-full h-2">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: "50%" }}
                                                    transition={{ duration: 1, delay: 1 }}
                                                    className="bg-yellow-400 h-2 rounded-full"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t border-white/20">
                                            <div className="flex items-center space-x-2">
                                                <FiCreditCard className="text-white" />
                                                <span className="text-white text-sm">**** 4242</span>
                                            </div>
                                            <div className="px-3 py-1 bg-yellow-400 rounded-full">
                                                <span className="text-purple-900 text-xs font-bold">GOLD</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating Stats */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1, duration: 0.5 }}
                                className="absolute -top-8 -left-8 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                        <FiTrendingUp className="text-green-600 text-xl" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900">98%</p>
                                        <p className="text-xs text-gray-500">Approval Rate</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.2, duration: 0.5 }}
                                className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                        <HiSparkles className="text-purple-600 text-xl" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-gray-900">500+</p>
                                        <p className="text-xs text-gray-500">Rewards Earned</p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                >
                    <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1 h-2 bg-gray-400 rounded-full mt-2"
                        />
                    </div>
                </motion.div>
            </section>
            <section className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50">
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 90, 0],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute -top-1/4 -left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            rotate: [90, 0, 90],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute -bottom-1/4 -right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                    />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                    </motion.div>
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                    >
                        {categories.map((category, index) => {
                            const MainIcon = category.icon;
                            const IllustrationIcon = category.illustration.mainIcon;

                            return (
                                <motion.div
                                    key={category.id}
                                    variants={cardVariants}
                                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                                    className="group relative"
                                >
                                    <div className={`relative bg-gradient-to-br ${category.bgGradient} rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-white/50`}>
                                        {/* Decorative gradient overlay */}
                                        <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${category.color} opacity-10 rounded-full blur-3xl`}></div>

                                        <div className="relative p-8">
                                            {/* Header with Icon */}
                                            <div className="flex items-center gap-4 mb-6">
                                                <div className={`p-4 rounded-2xl bg-gradient-to-br ${category.color} shadow-lg`}>
                                                    <MainIcon className="w-8 h-8 text-white" />
                                                </div>
                                                <div>
                                                    <h3 className={`text-2xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                                                        {category.title}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">Tailored BNPL Solution</p>
                                                </div>
                                            </div>

                                            {/* Content Grid */}
                                            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
                                                {/* Left Side - Text Content */}
                                                <div className="md:col-span-3 space-y-4">
                                                    <p className="text-gray-700 leading-relaxed">
                                                        {category.primaryText}
                                                    </p>
                                                    <p className="text-gray-600 text-sm leading-relaxed">
                                                        {category.secondaryText}
                                                    </p>

                                                    {/* Benefits List */}
                                                    <div className="flex flex-wrap gap-2 pt-2">
                                                        <div className="flex items-center gap-1 text-xs text-gray-600 bg-white/50 px-3 py-1 rounded-full">
                                                            <FiCheckCircle className="text-green-500" />
                                                            <span>Safe Limits</span>
                                                        </div>
                                                        <div className="flex items-center gap-1 text-xs text-gray-600 bg-white/50 px-3 py-1 rounded-full">
                                                            <FiCheckCircle className="text-green-500" />
                                                            <span>Instant Approval</span>
                                                        </div>
                                                        <div className="flex items-center gap-1 text-xs text-gray-600 bg-white/50 px-3 py-1 rounded-full">
                                                            <FiCheckCircle className="text-green-500" />
                                                            <span>No Hidden Fees</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Right Side - Illustration */}
                                                <div className="md:col-span-2 flex flex-col items-center justify-center space-y-4">
                                                    {/* Main Illustration Card */}
                                                    <motion.div
                                                        animate={{ y: [0, -10, 0] }}
                                                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                                        className={`relative w-full aspect-square max-w-[200px] bg-gradient-to-br ${category.color} rounded-2xl p-6 shadow-xl`}
                                                    >
                                                        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20"></div>
                                                        <div className="relative h-full flex flex-col items-center justify-center">
                                                            <IllustrationIcon className="w-16 h-16 text-white mb-4" />
                                                            <div className="text-white text-center">
                                                                <p className="text-xs opacity-80 mb-1">Available Credit</p>
                                                                <p className="text-2xl font-bold">{category.availableCredit}</p>
                                                            </div>
                                                            <div className="absolute top-3 right-3">
                                                                <motion.div
                                                                    animate={{ rotate: 360 }}
                                                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                                                >
                                                                    <HiSparkles className="text-yellow-300 text-xl" />
                                                                </motion.div>
                                                            </div>
                                                        </div>
                                                    </motion.div>

                                                    {/* Element Icons */}
                                                    <div className="grid grid-cols-3 gap-2 w-full">
                                                        {category.illustration.elements.map((element, idx) => (
                                                            <motion.div
                                                                key={idx}
                                                                initial={{ opacity: 0, scale: 0.8 }}
                                                                animate={{ opacity: 1, scale: 1 }}
                                                                transition={{ delay: 0.5 + idx * 0.1 }}
                                                                whileHover={{ scale: 1.1 }}
                                                                className={`${element.color} rounded-xl p-3 text-center shadow-sm hover:shadow-md transition-all cursor-pointer`}
                                                                title={element.label}
                                                            >
                                                                <element.icon className="w-5 h-5 mx-auto" />
                                                            </motion.div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* CTA Button */}
                                            <motion.button
                                                onClick={() => setIsModalOpen(true)}
                                                className={`w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r ${category.color} text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all group-hover:scale-[1.02]`}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <span>Get Started as {category.title}</span>
                                                <FiArrowRight className="w-5 h-5" />
                                            </motion.button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Hero;