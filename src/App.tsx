import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import HomePage from '@/pages/HomePage';
import AddPage from '@/pages/AddPage';
import IncomePage from '@/pages/IncomePage';
import HistoryPage from '@/pages/HistoryPage';
import DownloadPage from '@/pages/DownloadPage';
import BottomNav from '@/components/BottomNav';
import InstallPrompt from '@/components/InstallPrompt';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const { loadData } = useStore();

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'home' && (
        <HomePage 
          onAddExpense={() => handleNavigate('add')} 
          onAddIncome={() => handleNavigate('income')}
          onHistory={() => handleNavigate('history')} 
        />
      )}
      {currentPage === 'add' && (
        <AddPage onComplete={() => handleNavigate('home')} />
      )}
      {currentPage === 'income' && (
        <IncomePage onComplete={() => handleNavigate('home')} />
      )}
      {currentPage === 'history' && <HistoryPage />}
      {currentPage === 'download' && <DownloadPage />}
      
      {currentPage !== 'add' && currentPage !== 'income' && (
        <BottomNav currentPage={currentPage} onNavigate={handleNavigate} />
      )}
      
      <InstallPrompt />
    </div>
  );
}
