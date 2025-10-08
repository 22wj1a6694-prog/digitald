import { Link } from 'react-router-dom';
import { Trophy, User, LogOut, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const GameHeader = () => {
  return (
    <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
          <Trophy className="w-6 h-6" />
          <span>Digital Dronacharya</span>
        </Link>
      </div>
      
      <nav className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/">
            <Home className="w-4 h-4 mr-2" />
            Home
          </Link>
        </Button>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/dashboard">
            <Trophy className="w-4 h-4 mr-2" />
            Dashboard
          </Link>
        </Button>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/profile">
            <User className="w-4 h-4 mr-2" />
            Profile
          </Link>
        </Button>
        <Button variant="ghost" size="sm">
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </nav>
    </header>
  );
};
