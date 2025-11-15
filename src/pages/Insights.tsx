import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Target, AlertCircle, CheckCircle, ArrowRight, Lightbulb, PieChart, TrendingDown } from 'lucide-react';
import { Insight, SpendingData } from '../types/insights.type';

const Insights: React.FC = () => {
  const insights: Insight[] = [
    {
      id: 1,
      type: 'opportunity',
      icon: TrendingUp,
      title: 'Reduce Food Expenses',
      description: 'Cut monthly food spending by 20 AZN to improve your financial health.',
      impact: 'Safe limit increases to 220 AZN',
      currentValue: '120 AZN/month',
      targetValue: '100 AZN/month',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'from-emerald-50 to-teal-50'
    },
    {
      id: 2,
      type: 'growth',
      icon: DollarSign,
      title: 'Increase Stable Income',
      description: 'Boost your monthly income by 50 AZN through side gigs or freelancing.',
      impact: 'Unlock higher BNPL limit up to 500 AZN',
      currentValue: '800 AZN/month',
      targetValue: '850 AZN/month',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      id: 3,
      type: 'saving',
      icon: Target,
      title: 'Build Emergency Fund',
      description: 'Save 10% of your income monthly to create a financial safety net.',
      impact: 'Improves credit score & BNPL eligibility',
      currentValue: '0 AZN saved',
      targetValue: '80 AZN/month',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50'
    },
    {
      id: 4,
      type: 'warning',
      icon: AlertCircle,
      title: 'Reduce Entertainment Spending',
      description: 'Your entertainment expenses are 15% above recommended levels.',
      impact: 'Save 30 AZN monthly for better flexibility',
      currentValue: '80 AZN/month',
      targetValue: '50 AZN/month',
      color: 'from-amber-500 to-orange-500',
      bgColor: 'from-amber-50 to-orange-50'
    }
  ];

  const spendingData: SpendingData[] = [
    { category: 'Food', amount: 120, percentage: 30, color: 'bg-emerald-500' },
    { category: 'Transport', amount: 80, percentage: 20, color: 'bg-blue-500' },
    { category: 'Entertainment', amount: 80, percentage: 20, color: 'bg-amber-500' },
    { category: 'Bills', amount: 100, percentage: 25, color: 'bg-purple-500' },
    { category: 'Other', amount: 20, percentage: 5, color: 'bg-slate-400' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="insights" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-indigo-50/30 to-blue-50/20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-100 to-blue-100 px-4 py-2 rounded-full mb-4">
            <Lightbulb className="w-5 h-5 text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-700">AI-Powered Insights</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Your Personalized <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Financial Tips</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            AI-driven recommendations tailored to help you safely increase your BNPL limits and improve financial health.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Insights Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-2 space-y-4"
          >
            {insights.map((insight) => {
              const Icon = insight.icon;
              return (
                <motion.div
                  key={insight.id}
                  variants={cardVariants}
                  whileHover={{
                    x: 8,
                    transition: { duration: 0.3 }
                  }}
                  className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100"
                >
                  {/* Gradient accent */}
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${insight.color} rounded-l-2xl`}></div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Icon */}
                    <div className="shrink-0">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${insight.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-300">
                        {insight.title}
                      </h3>
                      <p className="text-slate-600 mb-4">
                        {insight.description}
                      </p>

                      {/* Metrics */}
                      <div className="flex flex-wrap items-center gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-500">Current:</span>
                          <span className="text-sm font-bold text-slate-900">{insight.currentValue}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-500">Target:</span>
                          <span className={`text-sm font-bold bg-gradient-to-r ${insight.color} bg-clip-text text-transparent`}>
                            {insight.targetValue}
                          </span>
                        </div>
                      </div>

                      {/* Impact badge */}
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${insight.bgColor} border border-slate-200`}>
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm font-semibold text-slate-700">{insight.impact}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Sidebar - Spending Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1 space-y-6"
          >
            {/* Spending Overview Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 sticky top-6">
              <div className="flex items-center gap-2 mb-6">
                <PieChart className="w-5 h-5 text-indigo-600" />
                <h3 className="text-xl font-bold text-slate-900">Spending Breakdown</h3>
              </div>

              {/* Spending bars */}
              <div className="space-y-4 mb-6">
                {spendingData.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{item.category}</span>
                      <span className="text-sm font-bold text-slate-900">{item.amount} AZN</span>
                    </div>
                    <div className="relative h-2 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                        className={`h-full ${item.color} rounded-full`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Total */}
              <div className="pt-4 border-t border-slate-200">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-slate-700">Total Monthly</span>
                  <span className="text-xl font-bold text-slate-900">400 AZN</span>
                </div>
              </div>

              {/* Quick stat */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
                className="mt-6 p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100"
              >
                <div className="flex items-start gap-3">
                  <TrendingDown className="w-5 h-5 text-indigo-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 mb-1">Potential Savings</p>
                    <p className="text-xs text-slate-600">
                      By following AI tips, you could save up to <span className="font-bold text-indigo-600">70 AZN/month</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Income Growth Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-indigo-500 to-blue-500 rounded-2xl p-6 shadow-lg text-white"
            >
              <TrendingUp className="w-8 h-8 mb-4" />
              <h4 className="text-lg font-bold mb-2">Your Progress</h4>
              <p className="text-sm opacity-90 mb-4">
                You've improved your financial score by 15% this month!
              </p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '65%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="h-full bg-white rounded-full"
                  />
                </div>
                <span className="text-sm font-bold">65%</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 inline-flex items-center gap-2"
          >
            View All Insights
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Insights;