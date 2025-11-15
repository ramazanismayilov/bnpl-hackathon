import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiEdit3, FiCpu, FiCheckCircle, FiTrendingUp, FiUser, FiDollarSign, FiShoppingBag, FiAward, FiArrowRight } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import { colorClasses, Step } from '../types/howItWorks.type';

const HowItWorks: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    const steps: Step[] = [
        {
            number: 1,
            title: "Enter Your Info",
            description: "Share key details like age, income, expenses, and your financial activity. This helps our AI understand your financial behavior safely and accurately. Takes less than 2 minutes.",
            icon: FiEdit3,
            color: "blue",
            details: [
                { icon: FiUser, text: "Basic personal details" },
                { icon: FiDollarSign, text: "Income & spending patterns" },
                { icon: FiShoppingBag, text: "Transaction history snapshot" }
            ]
        },
        {
            number: 2,
            title: "AI Evaluates Your Profile",
            description: "Our machine-learning model analyzes your financial behavior — income flow, spending categories, transaction volume, and credit history — to calculate a safe BNPL limit tailored to you.",
            icon: FiCpu,
            color: "purple",
            details: [
                { icon: HiSparkles, text: "AI-powered risk analysis" },
                { icon: FiTrendingUp, text: "Real-time scoring" },
                { icon: FiCheckCircle, text: "Responsible limit estimation" }
            ]
        },
        {
            number: 3,
            title: "Get Your Personalized Offer",
            description: "You receive an instant approval decision along with a personalized BNPL limit. If your requested amount isn’t approved, we provide an adjusted limit that fits your financial profile.",
            icon: FiCheckCircle,
            color: "green",
            details: [
                { icon: FiCheckCircle, text: "Instant approval decision" },
                { icon: FiDollarSign, text: "Custom credit limit" },
                { icon: FiAward, text: "Transparent and fee-free" }
            ]
        },
        {
            number: 4,
            title: "Earn Rewards & Increase Your Limit",
            description: "Make on-time payments to earn points, level up your profile, and unlock higher BNPL limits over time through our gamified system.",
            icon: FiTrendingUp,
            color: "orange",
            details: [
                { icon: HiSparkles, text: "Earn points & badges" },
                { icon: FiTrendingUp, text: "Increase your credit level" },
                { icon: FiAward, text: "Unlock exclusive rewards" }
            ]
        }
    ];


    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const stepVariants = {
        hidden: {
            opacity: 0,
            y: 50
        },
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
        <section
            id="how-it-works"
            ref={ref}
            className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50"
        >
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-6"
                    >
                        <HiSparkles className="text-blue-600" />
                        <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Simple Process
                        </span>
                    </motion.div>

                    <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                        How It Works
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Get your personalized, safe BNPL limit in minutes with our AI-powered credit analysis.
                    </p>
                </motion.div>

                {/* Steps Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {steps.map((step, index) => {
                        const colors = colorClasses[step.color];
                        const StepIcon = step.icon;

                        return (
                            <motion.div
                                key={step.number}
                                variants={stepVariants}
                                className="relative"
                            >
                                {/* Connector Line (desktop only) */}
                                {index < steps.length - 1 && (
                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        animate={isInView ? { scaleX: 1 } : {}}
                                        transition={{ duration: 0.8, delay: 0.3 + (index * 0.2) }}
                                        className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-gray-200 origin-left"
                                    >
                                        <motion.div
                                            animate={{ x: [0, 10, 0] }}
                                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                            className="absolute right-0 top-1/2 transform -translate-y-1/2"
                                        >
                                            <FiArrowRight className="text-gray-400" />
                                        </motion.div>
                                    </motion.div>
                                )}

                                {/* Step Card */}
                                <motion.div
                                    whileHover={{ y: -8, scale: 1.02 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow h-full relative overflow-hidden group cursor-pointer"
                                >
                                    {/* Background Decoration */}
                                    <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${colors.gradient} opacity-5 rounded-full group-hover:opacity-10 transition-opacity`} />

                                    {/* Step Number Badge */}
                                    <motion.div
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                        className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br ${colors.gradient} text-white font-bold text-lg mb-4 shadow-md`}
                                    >
                                        {step.number}
                                    </motion.div>

                                    {/* Icon */}
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        transition={{ duration: 0.3 }}
                                        className={`inline-flex items-center justify-center w-16 h-16 ${colors.bg} rounded-2xl mb-4`}
                                    >
                                        <StepIcon className={`${colors.text} text-3xl`} />
                                    </motion.div>

                                    {/* Title */}
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                                        {step.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                        {step.description}
                                    </p>

                                    {/* Details */}
                                    <div className="space-y-2">
                                        {step.details.map((detail, idx) => {
                                            const DetailIcon = detail.icon;
                                            return (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                                    transition={{ delay: 0.5 + (index * 0.2) + (idx * 0.1) }}
                                                    className="flex items-center space-x-2 text-sm text-gray-500"
                                                >
                                                    <DetailIcon className={`${colors.text} text-sm flex-shrink-0`} />
                                                    <span>{detail.text}</span>
                                                </motion.div>
                                            );
                                        })}
                                    </div>

                                    {/* Hover Effect Indicator */}
                                    <motion.div
                                        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colors.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`}
                                    />
                                </motion.div>

                                {/* Mobile Connector Arrow */}
                                {index < steps.length - 1 && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={isInView ? { opacity: 1 } : {}}
                                        transition={{ delay: 0.5 + (index * 0.2) }}
                                        className="lg:hidden flex justify-center my-4"
                                    >
                                        <motion.div
                                            animate={{ y: [0, 5, 0] }}
                                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                            className={`${colors.text}`}
                                        >
                                            <FiArrowRight className="text-2xl transform rotate-90" />
                                        </motion.div>
                                    </motion.div>
                                )}
                            </motion.div>
                        );
                    })}
                </motion.div>

             

                {/* Stats Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                    {[
                        { value: "2 min", label: "Average approval time" },
                        { value: "98%", label: "Approval rate" },
                        { value: "$5K", label: "Average credit limit" },
                        { value: "50K+", label: "Happy customers" }
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-xl p-6 shadow-md text-center"
                        >
                            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-600">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorks;