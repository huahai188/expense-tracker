import { useStore } from '@/store/useStore';
import RecordItem from '@/components/RecordItem';
import IncomeItem from '@/components/IncomeItem';
import { TrendingDown, TrendingUp, Calendar } from 'lucide-react';
import { CATEGORIES, INCOME_SOURCES } from '@/types';

export default function HistoryPage() {
  const { expenseRecords, incomeRecords, deleteExpense, deleteIncome } = useStore();

  const totalExpense = expenseRecords.reduce((sum, record) => sum + record.amount, 0);
  const totalIncome = incomeRecords.reduce((sum, record) => sum + record.amount, 0);

  const expenseStats = CATEGORIES.map((cat) => {
    const total = expenseRecords
      .filter((r) => r.category === cat.id)
      .reduce((sum, r) => sum + r.amount, 0);
    return { ...cat, total, percentage: expenseRecords.length > 0 ? (total / totalExpense) * 100 : 0 };
  }).filter((stat) => stat.total > 0);

  const incomeStats = INCOME_SOURCES.map((src) => {
    const total = incomeRecords
      .filter((r) => r.source === src.id)
      .reduce((sum, r) => sum + r.amount, 0);
    return { ...src, total, percentage: incomeRecords.length > 0 ? (total / totalIncome) * 100 : 0 };
  }).filter((stat) => stat.total > 0);

  const allRecords = [
    ...expenseRecords.map(r => ({ ...r, type: 'expense' as const })),
    ...incomeRecords.map(r => ({ ...r, type: 'income' as const })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'short',
    });
  };

  const groupedRecords = allRecords.reduce((groups, record) => {
    const dateKey = record.createdAt.split('T')[0];
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(record);
    return groups;
  }, {} as Record<string, typeof allRecords>);

  return (
    <div className="pb-24">
      <div className="p-4">
        <h1 className="text-xl font-semibold text-gray-800 mb-6">历史记录</h1>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gradient-to-br from-red-400 to-red-500 rounded-2xl p-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <TrendingDown className="w-4 h-4" />
              <span className="text-white/80 text-sm">本月支出</span>
            </div>
            <div className="text-2xl font-bold">¥{totalExpense.toFixed(2)}</div>
          </div>
          <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-white/80 text-sm">本月进账</span>
            </div>
            <div className="text-2xl font-bold">¥{totalIncome.toFixed(2)}</div>
          </div>
        </div>

        {expenseStats.length > 0 && (
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-3">支出分类</h3>
            <div className="space-y-2">
              {expenseStats.map((stat) => (
                <div key={stat.id} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: stat.color }}
                  />
                  <span className="flex-1 text-sm text-gray-600">{stat.name}</span>
                  <span className="text-sm font-medium text-gray-800">¥{stat.total.toFixed(2)}</span>
                  <span className="text-xs text-gray-400 w-12 text-right">{stat.percentage.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {incomeStats.length > 0 && (
          <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-3">进账来源</h3>
            <div className="space-y-2">
              {incomeStats.map((stat) => (
                <div key={stat.id} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: stat.color }}
                  />
                  <span className="flex-1 text-sm text-gray-600">{stat.name}</span>
                  <span className="text-sm font-medium text-gray-800">¥{stat.total.toFixed(2)}</span>
                  <span className="text-xs text-gray-400 w-12 text-right">{stat.percentage.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {allRecords.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Calendar className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-400">暂无记录</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedRecords).map(([date, dayRecords]) => {
              const dayExpense = dayRecords
                .filter(r => r.type === 'expense')
                .reduce((sum, r) => sum + r.amount, 0);
              const dayIncome = dayRecords
                .filter(r => r.type === 'income')
                .reduce((sum, r) => sum + r.amount, 0);
              const dayTotal = dayIncome - dayExpense;
              
              return (
                <div key={date}>
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">{formatDate(dayRecords[0].createdAt)}</span>
                    <span className={`text-xs ml-auto ${dayTotal >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {dayTotal >= 0 ? '+' : ''}¥{dayTotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {dayRecords.map((record) => 
                      record.type === 'expense' ? (
                        <RecordItem
                          key={record.id}
                          record={record}
                          onDelete={deleteExpense}
                        />
                      ) : (
                        <IncomeItem
                          key={record.id}
                          record={record}
                          onDelete={deleteIncome}
                        />
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
