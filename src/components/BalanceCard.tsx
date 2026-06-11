import { useEffect, useState, useRef } from 'react';
import { Wallet, Edit3, Check, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

interface BalanceCardProps {
  balance: number;
}

export default function BalanceCard({ balance }: BalanceCardProps) {
  const [displayBalance, setDisplayBalance] = useState(balance);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const prevBalance = useRef(balance);
  const { updateBalance } = useStore();

  useEffect(() => {
    const start = prevBalance.current;
    const end = balance;
    const duration = 500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = start + (end - start) * easeOutQuart;
      
      setDisplayBalance(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        prevBalance.current = end;
      }
    };

    animate();
  }, [balance]);

  const handleStartEdit = () => {
    setEditValue(balance.toFixed(2));
    setIsEditing(true);
  };

  const handleConfirmEdit = () => {
    const newValue = parseFloat(editValue);
    if (!isNaN(newValue) && newValue >= 0) {
      updateBalance(newValue);
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleConfirmEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-6 shadow-xl text-white mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-white/80 text-sm">当前余额</span>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleCancelEdit}
                className="p-1 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <button
                onClick={handleConfirmEdit}
                className="p-1 hover:bg-white/20 rounded-full transition-colors"
              >
                <Check className="w-5 h-5" />
              </button>
            </>
          ) : (
            <button
              onClick={handleStartEdit}
              className="flex items-center gap-1 hover:bg-white/20 rounded-full p-1 transition-colors"
            >
              <Edit3 className="w-5 h-5" />
            </button>
          )}
          <Wallet className="w-6 h-6 text-white/80" />
        </div>
      </div>
      
      {isEditing ? (
        <div className="flex items-center">
          <span className="text-4xl font-bold mr-2">¥</span>
          <input
            type="number"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyPress}
            className="bg-white/20 border-b-2 border-white/50 text-4xl font-bold text-white outline-none w-32"
            autoFocus
          />
        </div>
      ) : (
        <div className="text-4xl font-bold">
          ¥{displayBalance.toFixed(2)}
        </div>
      )}
    </div>
  );
}
