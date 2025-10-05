import React from 'react';
import { Home, Brain, BarChart3, Settings } from 'lucide-react';
import { PageType } from '../types';
import './BottomNavigation.css';

interface BottomNavigationProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({ currentPage, onPageChange }) => {
  const navItems = [
    { id: 'diary' as PageType, label: 'Diário', icon: Home },
    { id: 'insights' as PageType, label: 'Insights', icon: Brain },
    { id: 'charts' as PageType, label: 'Gráficos', icon: BarChart3 },
    { id: 'settings' as PageType, label: 'Configurações', icon: Settings },
  ];

  return (
    <nav className="bottom-navigation">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`nav-item ${currentPage === id ? 'active' : ''}`}
          onClick={() => onPageChange(id)}
        >
          <Icon size={20} />
          <span className="nav-label">{label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNavigation;
