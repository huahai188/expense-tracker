import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import CategorySelector from '@/components/CategorySelector';
import NumberPad from '@/components/NumberPad';

interface AddPageProps {
  onComplete: () => void;
}

export default function AddPage({ onComplete }: AddPageProps) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [note, setNote] = useState('');
  const { addExpense } = useStore();

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const handleConfirm = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    addExpense({
      amount: parseFloat(amount),
      category,
      note,
    });
    
    setAmount('');
    setCategory('food');
    setNote('');
    onComplete();
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <div className="flex-1 p-4">
        <h1 className="text-xl font-semibold text-gray-800 mb-6">记录支出</h1>
        
        <div className="bg-gradient-to-br from-red-400 to-red-500 rounded-3xl p-6 mb-6 text-white">
          <div className="text-white/80 text-sm mb-2">支出金额</div>
          <div className="text-5xl font-bold">
            ¥{amount || '0.00'}
          </div>
        </div>

        <div className="mb-6">
          <div className="text-gray-500 text-sm mb-3">分类</div>
          <CategorySelector selected={category} onChange={setCategory} />
        </div>

        <div>
          <div className="text-gray-500 text-sm mb-3">备注 (可选)</div>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="添加备注..."
            className="w-full bg-white rounded-2xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50"
            maxLength={50}
          />
        </div>
      </div>
      
      <NumberPad value={amount} onChange={setAmount} onConfirm={handleConfirm} />
    </div>
  );
}
