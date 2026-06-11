import { useStore } from '@/store/useStore';
import BalanceCard from '@/components/BalanceCard';
import RecordItem from '@/components/RecordItem';
import IncomeItem from '@/components/IncomeItem';
import { Plus, History, ArrowDownLeft } from 'lucide-react';

interface HomePageProps {
  onAddExpense: () => void;
  onAddIncome: () => void;
  onHistory: () => void;
}

export default function HomePage({ onAddExpense, onAddIncome, onHistory }: HomePageProps) {
  const { balance, expenseRecords, incomeRecords, deleteExpense, deleteIncome } = useStore();
  
  const recentExpenses = expenseRecords.slice(0, 3);
  const recentIncomes = incomeRecords.slice(0, 3);
  const allRecentRecords = [
    ...recentExpenses.map(r => ({ ...r, type: 'expense' as const })),
    ...recentIncomes.map(r => ({ ...r, type: 'income' as const })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="pb-24">
      <div className="p-4">
        <BalanceCard balance={balance} />
        
        <div className="flex gap-3 mb-6">
          <button 
            onClick={onAddExpense} 
            className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl p-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
          >
            <Plus className="w-5 h-5" />
            <span className="font-semibold">记支出</span>
          </button>
          <button 
            onClick={onAddIncome} 
            className="flex-1 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl p-4 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
          >
            <ArrowDownLeft className="w-5 h-5" />
            <span className="font-semibold">记进账</span>
          </button>
          <button 
            onClick={onHistory} 
            className="flex-1 bg-white text-gray-700 rounded-2xl p-4 flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-shadow"
          >
            <History className="w-5 h-5" />
            <span className="font-semibold">历史</span>
          </button>
        </div>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">最近记录</h2>
          {(expenseRecords.length + incomeRecords.length) > 5 && (
            <button onClick={onHistory} className="text-sm text-primary">查看全部</button>
          )}
        </div>
        
        {allRecentRecords.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <History className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-400">暂无记录</p>
            <p className="text-sm text-gray-300">点击上方按钮开始记账</p>
          </div>
        ) : (
          <div className="space-y-3">
            {allRecentRecords.map((record) => 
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
        )}
      </div>
    </div>
  );
}
