export interface Insight {
  id: number;
  type: 'opportunity' | 'growth' | 'saving' | 'warning';
  icon: React.ElementType;
  title: string;
  description: string;
  impact: string;
  currentValue: string;
  targetValue: string;
  color: string; 
  bgColor: string; 
}

export interface SpendingData {
  category: string;
  amount: number;
  percentage: number;
  color: string; 
}