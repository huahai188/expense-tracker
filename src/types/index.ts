export interface ExpenseRecord {
  id: string;
  amount: number;
  category: string;
  note: string;
  createdAt: string;
}

export interface IncomeRecord {
  id: string;
  amount: number;
  source: string;
  note: string;
  createdAt: string;
}

export const INCOME_SOURCES: { id: string; name: string; icon: string; color: string }[] = [
  { id: 'salary', name: '工资', icon: 'Briefcase', color: '#10B981' },
  { id: 'bonus', name: '奖金', icon: 'Gift', color: '#F59E0B' },
  { id: 'investment', name: '投资', icon: 'TrendingUp', color: '#3B82F6' },
  { id: 'freelance', name: '兼职', icon: 'Laptop', color: '#8B5CF6' },
  { id: 'other', name: '其他', icon: 'MoreHorizontal', color: '#6B7280' },
];

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const CATEGORIES: Category[] = [
  { id: 'food', name: '餐饮', icon: 'Utensils', color: '#EF4444' },
  { id: 'transport', name: '交通', icon: 'Car', color: '#3B82F6' },
  { id: 'shopping', name: '购物', icon: 'ShoppingBag', color: '#8B5CF6' },
  { id: 'entertainment', name: '娱乐', icon: 'Gamepad2', color: '#F59E0B' },
  { id: 'other', name: '其他', icon: 'MoreHorizontal', color: '#6B7280' },
];
