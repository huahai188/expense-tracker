import { Home, Plus, History, Smartphone } from 'lucide-react';

interface BottomNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: 'home', icon: Home, label: '首页' },
    { id: 'add', icon: Plus, label: '记账' },
    { id: 'history', icon: History, label: '历史' },
    { id: 'download', icon: Smartphone, label: '下载' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 z-50">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                isActive ? 'text-primary' : 'text-gray-400'
              }`}
            >
              <div className={`p-2 rounded-xl transition-all ${
                isActive ? 'bg-primary/10' : ''
              }`}>
                <Icon className={`w-6 h-6 ${item.id === 'add' ? 'text-white' : ''}`} />
              </div>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
