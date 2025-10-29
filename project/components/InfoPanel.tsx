import React from 'react';
import { motion } from 'motion/react';
import { 
  Info, 
  TrendingUp, 
  Award, 
  Zap, 
  AlertCircle, 
  CheckCircle, 
  Lightbulb,
  Target,
  Globe,
  DollarSign,
  Users,
  Star,
  X
} from 'lucide-react';

type InfoPanelVariant = 
  | 'info' 
  | 'success' 
  | 'warning' 
  | 'tip' 
  | 'economic' 
  | 'achievement' 
  | 'stats'
  | 'premium';

interface InfoPanelProps {
  variant?: InfoPanelVariant;
  title: string;
  description?: string;
  value?: string | number;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
  animated?: boolean;
  compact?: boolean;
  badge?: string;
}

const variantStyles = {
  info: {
    bg: 'bg-gradient-to-br from-blue-500/10 to-blue-600/5',
    border: 'border-blue-500/30',
    icon: 'text-blue-500',
    iconBg: 'bg-blue-500/20',
    Icon: Info,
  },
  success: {
    bg: 'bg-gradient-to-br from-green-500/10 to-green-600/5',
    border: 'border-green-500/30',
    icon: 'text-green-500',
    iconBg: 'bg-green-500/20',
    Icon: CheckCircle,
  },
  warning: {
    bg: 'bg-gradient-to-br from-orange-500/10 to-orange-600/5',
    border: 'border-orange-500/30',
    icon: 'text-orange-500',
    iconBg: 'bg-orange-500/20',
    Icon: AlertCircle,
  },
  tip: {
    bg: 'bg-gradient-to-br from-purple-500/10 to-purple-600/5',
    border: 'border-purple-500/30',
    icon: 'text-purple-500',
    iconBg: 'bg-purple-500/20',
    Icon: Lightbulb,
  },
  economic: {
    bg: 'bg-gradient-to-br from-amber-500/10 to-amber-600/5',
    border: 'border-amber-500/30',
    icon: 'text-amber-500',
    iconBg: 'bg-amber-500/20',
    Icon: TrendingUp,
  },
  achievement: {
    bg: 'bg-gradient-to-br from-yellow-500/10 to-yellow-600/5',
    border: 'border-yellow-500/30',
    icon: 'text-yellow-500',
    iconBg: 'bg-yellow-500/20',
    Icon: Award,
  },
  stats: {
    bg: 'bg-gradient-to-br from-cyan-500/10 to-cyan-600/5',
    border: 'border-cyan-500/30',
    icon: 'text-cyan-500',
    iconBg: 'bg-cyan-500/20',
    Icon: Target,
  },
  premium: {
    bg: 'bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-indigo-500/10',
    border: 'border-pink-500/30',
    icon: 'text-pink-500',
    iconBg: 'bg-gradient-to-br from-pink-500/20 to-purple-500/20',
    Icon: Star,
  },
};

export const InfoPanel: React.FC<InfoPanelProps> = ({
  variant = 'info',
  title,
  description,
  value,
  icon,
  children,
  dismissible = false,
  onDismiss,
  className = '',
  animated = true,
  compact = false,
  badge,
}) => {
  const style = variantStyles[variant];
  const IconComponent = style.Icon;

  const containerVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
      }
    },
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: { 
      scale: 1, 
      rotate: 0,
      transition: {
        type: 'spring',
        stiffness: 200,
        damping: 15,
        delay: 0.2,
      }
    },
  };

  const content = (
    <div
      className={`
        ${style.bg} ${style.border} border rounded-2xl overflow-hidden
        ${compact ? 'p-3' : 'p-4'}
        ${className}
        backdrop-blur-sm
      `}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <motion.div
          variants={animated ? iconVariants : undefined}
          initial={animated ? 'hidden' : undefined}
          animate={animated ? 'visible' : undefined}
          className={`
            ${style.iconBg} ${compact ? 'w-10 h-10' : 'w-12 h-12'} 
            rounded-xl flex items-center justify-center flex-shrink-0
            ${variant === 'premium' ? 'shadow-lg' : ''}
          `}
        >
          {icon || <IconComponent className={`${style.icon} ${compact ? 'w-5 h-5' : 'w-6 h-6'}`} />}
        </motion.div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className={`${style.icon} ${compact ? '' : ''}`}>
                {title}
              </h3>
              {badge && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className={`
                    ${style.iconBg} ${style.icon} 
                    px-2 py-0.5 rounded-full text-xs
                  `}
                >
                  {badge}
                </motion.span>
              )}
            </div>
            {dismissible && onDismiss && (
              <button
                onClick={onDismiss}
                className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {value && (
            <motion.div
              initial={animated ? { opacity: 0, x: -20 } : undefined}
              animate={animated ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 0.3 }}
              className={`${style.icon} ${compact ? 'text-xl' : 'text-2xl'} mb-2`}
            >
              {value}
            </motion.div>
          )}

          {description && (
            <p className={`text-gray-400 ${compact ? 'text-sm' : ''}`}>
              {description}
            </p>
          )}

          {children && (
            <motion.div
              initial={animated ? { opacity: 0 } : undefined}
              animate={animated ? { opacity: 1 } : undefined}
              transition={{ delay: 0.4 }}
              className="mt-3"
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );

  if (animated) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {content}
      </motion.div>
    );
  }

  return content;
};

// Specialized Economic Impact Panel
interface EconomicImpactPanelProps {
  totalSpent: number;
  madeInIndiaSpent: number;
  gdpContribution: number;
  jobsSupported: number;
  className?: string;
}

export const EconomicImpactPanel: React.FC<EconomicImpactPanelProps> = ({
  totalSpent,
  madeInIndiaSpent,
  gdpContribution,
  jobsSupported,
  className = '',
}) => {
  const impactPercentage = totalSpent > 0 ? ((madeInIndiaSpent / totalSpent) * 100).toFixed(1) : 0;

  return (
    <InfoPanel
      variant="economic"
      title="Your Economic Impact"
      badge="🇮🇳"
      className={className}
    >
      <div className="space-y-3">
        {/* Impact Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-black/20 rounded-xl p-3 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <Globe className="w-4 h-4 text-amber-400" />
              <span className="text-xs text-gray-400">GDP Impact</span>
            </div>
            <div className="text-amber-400">₹{gdpContribution.toLocaleString()}</div>
          </div>
          
          <div className="bg-black/20 rounded-xl p-3 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-green-400" />
              <span className="text-xs text-gray-400">Jobs Supported</span>
            </div>
            <div className="text-green-400">{jobsSupported}</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400">Made in India Purchases</span>
            <span className="text-xs text-amber-400">{impactPercentage}%</span>
          </div>
          <div className="h-2 bg-black/40 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${impactPercentage}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
            />
          </div>
        </div>

        {/* Insight */}
        <div className="flex items-start gap-2 text-sm text-gray-400 bg-black/20 rounded-xl p-3">
          <Lightbulb className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs">
            Your purchases have contributed ₹{gdpContribution.toLocaleString()} to India's GDP 
            and supported {jobsSupported} local jobs! 🎉
          </p>
        </div>
      </div>
    </InfoPanel>
  );
};

// Product Info Panel
interface ProductInfoPanelProps {
  productName: string;
  madeInIndia: boolean;
  region?: string;
  manufacturer?: string;
  certifications?: string[];
  className?: string;
}

export const ProductInfoPanel: React.FC<ProductInfoPanelProps> = ({
  productName,
  madeInIndia,
  region,
  manufacturer,
  certifications = [],
  className = '',
}) => {
  if (!madeInIndia) return null;

  return (
    <InfoPanel
      variant="success"
      title="🇮🇳 Made in India"
      badge="Verified"
      className={className}
    >
      <div className="space-y-2">
        {region && (
          <div className="flex items-center gap-2 text-sm">
            <Globe className="w-4 h-4 text-green-400" />
            <span className="text-gray-400">Manufactured in:</span>
            <span className="text-white">{region}</span>
          </div>
        )}
        
        {manufacturer && (
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-green-400" />
            <span className="text-gray-400">By:</span>
            <span className="text-white">{manufacturer}</span>
          </div>
        )}

        {certifications.length > 0 && (
          <div>
            <div className="text-xs text-gray-400 mb-1">Certifications:</div>
            <div className="flex flex-wrap gap-1">
              {certifications.map((cert, index) => (
                <motion.span
                  key={index}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                  className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-lg"
                >
                  {cert}
                </motion.span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-start gap-2 text-xs text-gray-400 bg-green-500/10 rounded-lg p-2 mt-2">
          <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0 mt-0.5" />
          <p>
            Buying this product supports local businesses and contributes to India's economy!
          </p>
        </div>
      </div>
    </InfoPanel>
  );
};

// Points & Rewards Panel
interface PointsPanelProps {
  pointsToEarn: number;
  tierBonus?: number;
  madeInIndiaBonus?: number;
  className?: string;
}

export const PointsPanel: React.FC<PointsPanelProps> = ({
  pointsToEarn,
  tierBonus = 0,
  madeInIndiaBonus = 0,
  className = '',
}) => {
  const totalPoints = pointsToEarn + tierBonus + madeInIndiaBonus;

  return (
    <InfoPanel
      variant="achievement"
      title="Points Reward"
      value={`+${totalPoints}`}
      icon={<Zap className="w-6 h-6 text-yellow-500" />}
      className={className}
      compact
    >
      <div className="space-y-1.5 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-400">Base Points:</span>
          <span className="text-white">{pointsToEarn}</span>
        </div>
        {tierBonus > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Tier Bonus:</span>
            <span className="text-yellow-400">+{tierBonus}</span>
          </div>
        )}
        {madeInIndiaBonus > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-gray-400">🇮🇳 Bonus:</span>
            <span className="text-green-400">+{madeInIndiaBonus}</span>
          </div>
        )}
      </div>
    </InfoPanel>
  );
};

// Achievement Progress Panel
interface AchievementPanelProps {
  title: string;
  description: string;
  progress: number;
  maxProgress: number;
  reward: string;
  icon?: React.ReactNode;
  className?: string;
}

export const AchievementPanel: React.FC<AchievementPanelProps> = ({
  title,
  description,
  progress,
  maxProgress,
  reward,
  icon,
  className = '',
}) => {
  const percentage = (progress / maxProgress) * 100;
  const isComplete = progress >= maxProgress;

  return (
    <InfoPanel
      variant={isComplete ? 'success' : 'achievement'}
      title={title}
      description={description}
      icon={icon}
      badge={isComplete ? 'Complete!' : `${progress}/${maxProgress}`}
      className={className}
    >
      <div className="space-y-2">
        {/* Progress Bar */}
        <div className="relative">
          <div className="h-2 bg-black/40 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`
                h-full rounded-full
                ${isComplete 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                  : 'bg-gradient-to-r from-yellow-500 to-amber-500'
                }
              `}
            />
          </div>
          {isComplete && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 right-0"
            >
              <CheckCircle className="w-4 h-4 text-green-400" />
            </motion.div>
          )}
        </div>

        {/* Reward */}
        <div className="flex items-center gap-2 text-sm bg-black/20 rounded-lg p-2">
          <Award className="w-4 h-4 text-amber-400" />
          <span className="text-gray-400">Reward:</span>
          <span className="text-amber-400">{reward}</span>
        </div>
      </div>
    </InfoPanel>
  );
};

// Tip Panel
interface TipPanelProps {
  tip: string;
  category?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

export const TipPanel: React.FC<TipPanelProps> = ({
  tip,
  category = 'Pro Tip',
  dismissible = true,
  onDismiss,
  className = '',
}) => {
  return (
    <InfoPanel
      variant="tip"
      title={category}
      description={tip}
      dismissible={dismissible}
      onDismiss={onDismiss}
      className={className}
      compact
    />
  );
};

// Stats Panel
interface StatsPanelProps {
  label: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  className?: string;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  label,
  value,
  change,
  icon,
  className = '',
}) => {
  return (
    <div className={`bg-gradient-to-br from-gray-800/40 to-gray-900/40 border border-gray-700/50 rounded-2xl p-4 backdrop-blur-sm ${className}`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="text-sm text-gray-400 mb-1">{label}</div>
          <div className="text-2xl text-white">{value}</div>
        </div>
        {icon && (
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>
      {change !== undefined && (
        <div className={`flex items-center gap-1 text-sm ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          <TrendingUp className={`w-4 h-4 ${change < 0 ? 'rotate-180' : ''}`} />
          <span>{change >= 0 ? '+' : ''}{change}%</span>
          <span className="text-gray-500">vs last week</span>
        </div>
      )}
    </div>
  );
};
