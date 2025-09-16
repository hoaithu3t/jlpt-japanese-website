import { BookOpen, User, History, Star, Home, Target } from "lucide-react";
import { Button } from "./ui/button";

type AppView = 'home' | 'levelSelection' | 'levelExams' | 'exam' | 'results' | 'vocabulary' | 'history';

interface HeaderProps {
  activeView: string;
  onViewChange: (view: AppView) => void;
}

export function Header({ activeView, onViewChange }: HeaderProps) {
  return (
    <header className="border-b bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onViewChange('home')}>
          <BookOpen className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-medium">JLPT Coach</h1>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <button 
            onClick={() => onViewChange('home')}
            className={`flex items-center space-x-2 transition-colors ${
              activeView === 'home' ? 'text-primary' : 'text-foreground hover:text-primary'
            }`}
          >
            <Home className="h-4 w-4" />
            <span>Trang chủ</span>
          </button>
          <button 
            onClick={() => onViewChange('levelSelection')}
            className={`flex items-center space-x-2 transition-colors ${
              activeView === 'levelSelection' || activeView === 'levelExams' ? 'text-primary' : 'text-foreground hover:text-primary'
            }`}
          >
            <Target className="h-4 w-4" />
            <span>Luyện thi</span>
          </button>
          <button 
            onClick={() => onViewChange('vocabulary')}
            className={`flex items-center space-x-2 transition-colors ${
              activeView === 'vocabulary' ? 'text-primary' : 'text-foreground hover:text-primary'
            }`}
          >
            <Star className="h-4 w-4" />
            <span>Từ vựng</span>
          </button>
          <button 
            onClick={() => onViewChange('history')}
            className={`flex items-center space-x-2 transition-colors ${
              activeView === 'history' ? 'text-primary' : 'text-foreground hover:text-primary'
            }`}
          >
            <History className="h-4 w-4" />
            <span>Lịch sử</span>
          </button>
        </nav>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <User className="h-4 w-4 mr-2" />
            Tài khoản
          </Button>
        </div>
      </div>
    </header>
  );
}