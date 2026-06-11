import { INCOME_SOURCES } from '@/types';
import { Briefcase, Gift, TrendingUp, Laptop, MoreHorizontal, Trash2 } from 'lucide-react';
import type { IncomeRecord } from '@/types';

interface IncomeItemProps {
  record: IncomeRecord;
  onDelete: (id: string) => void;
}

const IconMap: Record<string, typeof Briefcase> = {
  Briefcase,
  Gift,
  TrendingUp,
  Laptop,
  MoreHorizontal,
};

export default function IncomeItem({ record, onDelete }: IncomeItemProps) {
  const source = INCOME_SOURCES.find(s => s.id === record.source);
  const IconComponent = source ? IconMap[source.icon] || MoreHorizontal : MoreHorizontal;
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      const hours = Math.floor(diff / (1000 * 60 * 60));
      if (hours === 0) {
        const minutes = Math.floor(diff / (1000 * 60));
        return `${minutes}分钟前`;
      }
      return `${hours}小时前`;
    } else if (days === 1) {
      return '昨天';
    } else {
      return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-green-100">
      <div className="flex items-center gap-3">
        <div 
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${source?.color}15` }}
        >
          <IconComponent className="w-6 h-6" style={{ color: source?.color }} />
        </div>
        <div>
          <div className="font-medium text-gray-800">{source?.name}</div>
          {record.note && (
            <div className="text-sm text-gray-500 truncate max-w-[200px]">{record.note}</div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="font-bold text-green-600">+¥{record.amount.toFixed(2)}</div>
          <div className="text-xs text-gray-400">{formatDate(record.createdAt)}</div>
        </div>
        <button 
          onClick={() => onDelete(record.id)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
