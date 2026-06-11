import { CATEGORIES } from '@/types';
import { Utensils, Car, ShoppingBag, Gamepad2, MoreHorizontal } from 'lucide-react';

interface CategorySelectorProps {
  selected: string;
  onChange: (category: string) => void;
}

const IconMap: Record<string, typeof Utensils> = {
  Utensils,
  Car,
  ShoppingBag,
  Gamepad2,
  MoreHorizontal,
};

export default function CategorySelector({ selected, onChange }: CategorySelectorProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {CATEGORIES.map((category) => {
        const IconComponent = IconMap[category.icon] || MoreHorizontal;
        const isSelected = selected === category.id;
        
        return (
          <button
            key={category.id}
            onClick={() => onChange(category.id)}
            className={`flex flex-col items-center gap-2 px-4 py-3 rounded-2xl transition-all min-w-[72px] ${
              isSelected 
                ? 'bg-gray-800 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <IconComponent className="w-6 h-6" style={isSelected ? {} : { color: category.color }} />
            <span className="text-xs font-medium">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
}
