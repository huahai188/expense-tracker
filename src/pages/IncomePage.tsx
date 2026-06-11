import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { INCOME_SOURCES } from '@/types';
import { Briefcase, Gift, TrendingUp, Laptop, MoreHorizontal, Check } from 'lucide-react';

interface IncomePageProps {
  onComplete: () => void;
}

const IconMap: Record<string, typeof Briefcase> = {
  Briefcase,
  Gift,
  TrendingUp,
  Laptop,
  MoreHorizontal,
};

export default function IncomePage({ onComplete }: IncomePageProps) {
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('salary');
  const [note, setNote] = useState('');
  const { addIncome } = useStore();

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const handleKeyPress = (key: string) => {
    if (key === 'delete') {
      setAmount(prev => prev.slice(0, -1));
    } else if (key === '.') {
      if (!amount.includes('.')) {
        setAmount(prev => prev + '.');
      }
    } else {
      const newValue = amount + key;
      const parts = newValue.split('.');
      if (parts[1] && parts[1].length > 2) return;
      setAmount(newValue);
    }
  };

  const handleConfirm = () => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    addIncome({
      amount: parseFloat(amount),
      source,
      note,
    });
    
    setAmount('');
    setSource('salary');
    setNote('');
    onComplete();
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <div className="flex-1 p-4">
        <h1 className="text-xl font-semibold text-gray-800 mb-6">记录进账</h1>
        
        <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-6 mb-6 text-white">
          <div className="text-white/80 text-sm mb-2">进账金额</div>
          <div className="text-5xl font-bold">
            ¥{amount || '0.00'}
          </div>
        </div>

        <div className="mb-6">
          <div className="text-gray-500 text-sm mb-3">进账来源</div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {INCOME_SOURCES.map((src) => {
              const IconComponent = IconMap[src.icon] || MoreHorizontal;
              const isSelected = source === src.id;
              
              return (
                <button
                  key={src.id}
                  onClick={() => setSource(src.id)}
                  className={`flex flex-col items-center gap-2 px-4 py-3 rounded-2xl transition-all min-w-[72px] ${
                    isSelected 
                      ? 'bg-gray-800 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <IconComponent className="w-6 h-6" style={isSelected ? {} : { color: src.color }} />
                  <span className="text-xs font-medium">{src.name}</span>
                </button>
              );
            })}
          </div>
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
      
      <div className="bg-gray-100 rounded-t-3xl p-4 pt-6">
        <div className="grid grid-cols-3 gap-3">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'delete'].map((key) => (
            <button
              key={key}
              onClick={() => handleKeyPress(key)}
              className={`h-16 rounded-2xl flex items-center justify-center text-xl font-semibold transition-all active:scale-95 ${
                key === 'delete'
                  ? 'bg-gray-300 text-gray-600'
                  : 'bg-white text-gray-800 shadow-sm hover:shadow-md'
              }`}
            >
              {key === 'delete' ? 'DEL' : key}
            </button>
          ))}
        </div>
        <button
          onClick={handleConfirm}
          disabled={!amount || parseFloat(amount) <= 0}
          className={`w-full h-16 rounded-2xl flex items-center justify-center text-xl font-semibold mt-3 transition-all active:scale-95 ${
            amount && parseFloat(amount) > 0
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <Check className="w-6 h-6 mr-2" />
          确认进账
        </button>
      </div>
    </div>
  );
}
