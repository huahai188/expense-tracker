import { Delete, Check } from 'lucide-react';

interface NumberPadProps {
  value: string;
  onChange: (value: string) => void;
  onConfirm: () => void;
}

const keys = [
  { key: '1', type: 'number' },
  { key: '2', type: 'number' },
  { key: '3', type: 'number' },
  { key: '4', type: 'number' },
  { key: '5', type: 'number' },
  { key: '6', type: 'number' },
  { key: '7', type: 'number' },
  { key: '8', type: 'number' },
  { key: '9', type: 'number' },
  { key: '.', type: 'decimal' },
  { key: '0', type: 'number' },
  { key: 'delete', type: 'delete' },
];

export default function NumberPad({ value, onChange, onConfirm }: NumberPadProps) {
  const handleKeyPress = (key: string) => {
    if (key === 'delete') {
      onChange(value.slice(0, -1));
    } else if (key === '.') {
      if (!value.includes('.')) {
        onChange(value + '.');
      }
    } else {
      const newValue = value + key;
      const parts = newValue.split('.');
      if (parts[1] && parts[1].length > 2) return;
      onChange(newValue);
    }
  };

  return (
    <div className="bg-gray-100 rounded-t-3xl p-4 pt-6">
      <div className="grid grid-cols-3 gap-3">
        {keys.map(({ key, type }) => (
          <button
            key={key}
            onClick={() => handleKeyPress(key)}
            className={`h-16 rounded-2xl flex items-center justify-center text-xl font-semibold transition-all active:scale-95 ${
              type === 'delete'
                ? 'bg-gray-300 text-gray-600'
                : 'bg-white text-gray-800 shadow-sm hover:shadow-md'
            }`}
          >
            {key === 'delete' ? <Delete className="w-6 h-6" /> : key}
          </button>
        ))}
      </div>
      <button
        onClick={onConfirm}
        disabled={!value || parseFloat(value) <= 0}
        className={`w-full h-16 rounded-2xl flex items-center justify-center text-xl font-semibold mt-3 transition-all active:scale-95 ${
          value && parseFloat(value) > 0
            ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        <Check className="w-6 h-6 mr-2" />
        确认记账
      </button>
    </div>
  );
}
