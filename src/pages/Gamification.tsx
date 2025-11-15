import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Zap, Sparkles, CheckCircle, Clock, Gift, ArrowUp } from 'lucide-react';
import { Level, LevelBenefit, Reward } from '../types/gamification.type';

const Gamification: React.FC = () => {
  const [currentPoints] = useState(450);
  const [currentLevel] = useState('Silver');

  const levels: Level[] = [
    { name: 'Bronze', min: 0, max: 299, color: 'from-amber-600 to-orange-600', icon: Trophy },
    { name: 'Silver', min: 300, max: 699, color: 'from-slate-400 to-slate-600', icon: Star },
    { name: 'Gold', min: 700, max: 1199, color: 'from-yellow-400 to-amber-500', icon: Zap },
    { name: 'Platinum', min: 1200, max: 9999, color: 'from-purple-400 to-indigo-500', icon: Sparkles }
  ];

  const rewards: Reward[] = [
    {
      action: 'Pay on Time',
      points: '+10 points',
      icon: CheckCircle,
      color: 'from-emerald-500 to-teal-500'
    },
    {
      action: 'Early Payment',
      points: '+5 points',
      icon: Clock,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      action: 'Refer a Friend',
      points: '+50 points',
      icon: Gift,
      color: 'from-purple-500 to-pink-500'
    },
    {
      action: 'Complete Profile',
      points: '+25 points',
      icon: Star,
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const levelBenefits: LevelBenefit[] = [
    { level: 'Bronze', limit: '$500', cashback: '0.5%', support: 'Email' },
    { level: 'Silver', limit: '$1,500', cashback: '1%', support: 'Priority' },
    { level: 'Gold', limit: '$3,000', cashback: '1.5%', support: 'Priority' },
    { level: 'Platinum', limit: '$5,000', cashback: '2%', support: 'Dedicated' }
  ];

  const getCurrentLevelData = () => {
    return levels.find(l => l.name === currentLevel);
  };

  const getNextLevel = () => {
    const currentIndex = levels.findIndex(l => l.name === currentLevel);
    return currentIndex < levels.length - 1 ? levels[currentIndex + 1] : null;
  };

  const currentLevelData: Level | undefined = getCurrentLevelData();
  const nextLevel: Level | null = getNextLevel();

  const pointsInLevel = currentLevelData ? currentPoints - currentLevelData.min : 0;
  const pointsNeededForNext = currentLevelData && nextLevel ? nextLevel.min - currentLevelData.min : 0;
  const progressPercentage = pointsNeededForNext > 0 ? (pointsInLevel / pointsNeededForNext) * 100 : 100;

  return (
    <section id="gamification" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-purple-50/30 to-pink-50/20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-1/4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Level Up Your <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Financial Game</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Build your credit behavior, earn points, and unlock higher BNPL limits with every responsible payment.
          </p>
        </motion.div>

        {/* Current Level Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 mb-8 border border-slate-100"
        >
          {/* Level Badge */}
          <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
            <div className="flex items-center gap-4 mb-4 sm:mb-0">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`p-4 rounded-2xl bg-gradient-to-br ${currentLevelData?.color} shadow-lg`}
              >
                {React.createElement(currentLevelData!.icon, { className: "w-8 h-8 text-white" })}
              </motion.div>
              <div>
                <p className="text-sm text-slate-500 uppercase tracking-wide">Current Level</p>
                <h3 className={`text-3xl font-bold bg-gradient-to-r ${currentLevelData?.color} bg-clip-text text-transparent`}>
                  {currentLevel}
                </h3>
              </div>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-sm text-slate-500">Your Points</p>
              <motion.p
                key={currentPoints}
                initial={{ scale: 1.2, color: '#8b5cf6' }}
                animate={{ scale: 1, color: '#0f172a' }}
                className="text-4xl font-bold text-slate-900"
              >
                {currentPoints}
              </motion.p>
            </div>
          </div>

          {/* Progress Bar */}
          {nextLevel && (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm text-slate-600">
                  Progress to <span className="font-semibold text-slate-900">{nextLevel.name}</span>
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  {nextLevel.min - currentPoints} points to go
                </p>
              </div>
              <div className="relative h-4 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progressPercentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                  className={`h-full bg-gradient-to-r ${nextLevel.color} rounded-full relative`}
                >
                  <motion.div
                    animate={{ x: [0, 100, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />
                </motion.div>
              </div>
            </div>
          )}

          {/* Level Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-gradient-to-br from-slate-50 to-purple-50/30 rounded-2xl">
            <div className="text-center">
              <p className="text-sm text-slate-500 mb-1">BNPL Limit</p>
              <p className="text-xl font-bold text-slate-900">{levelBenefits.find(b => b.level === currentLevel)?.limit}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-slate-500 mb-1">Cashback</p>
              <p className="text-xl font-bold text-purple-600">{levelBenefits.find(b => b.level === currentLevel)?.cashback}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-slate-500 mb-1">Support</p>
              <p className="text-xl font-bold text-slate-900">{levelBenefits.find(b => b.level === currentLevel)?.support}</p>
            </div>
          </div>
        </motion.div>

        {/* Earn Points Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            How to Earn Points
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {rewards.map((reward, index) => {
              const Icon = reward.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer group"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${reward.color} mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{reward.action}</h4>
                  <p className={`text-lg font-bold bg-gradient-to-r ${reward.color} bg-clip-text text-transparent`}>
                    {reward.points}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* All Levels Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
            Level Benefits
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {levels.map((level, index) => {
              const Icon = level.icon;
              const benefits = levelBenefits[index];
              const isCurrentLevel = level.name === currentLevel;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`relative bg-white rounded-2xl p-6 shadow-lg transition-all duration-300 border-2 ${isCurrentLevel ? 'border-purple-500 ring-2 ring-purple-200' : 'border-slate-100'
                    }`}
                >
                  {isCurrentLevel && (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -top-3 -right-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg"
                    >
                      You're Here
                    </motion.div>
                  )}

                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${level.color} mb-4 shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  <h4 className={`text-xl font-bold mb-2 bg-gradient-to-r ${level.color} bg-clip-text text-transparent`}>
                    {level.name}
                  </h4>

                  <p className="text-sm text-slate-500 mb-4">{level.min}+ points</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Limit:</span>
                      <span className="font-semibold text-slate-900">{benefits.limit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Cashback:</span>
                      <span className="font-semibold text-purple-600">{benefits.cashback}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Support:</span>
                      <span className="font-semibold text-slate-900">{benefits.support}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 inline-flex items-center gap-2"
          >
            <ArrowUp className="w-5 h-5" />
            Start Earning Points
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Gamification;