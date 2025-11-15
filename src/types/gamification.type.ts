export interface Level {
  name: string;
  min: number;
  max: number;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Reward {
  action: string;
  points: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

export interface LevelBenefit {
  level: string;
  limit: string;
  cashback: string;
  support: string;
}