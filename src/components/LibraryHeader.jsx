import { Library, LogOut, Search, Settings, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { authService } from "../lib/authService";

const LibraryHeader = () => {
  const location = useLocation();
  const { user, isAdmin } = useAuth();

  const handleLogout = async () => {
    await authService.logout();
  };

  return (
    <header className="bg-archive-bg border-b border-archive-gold/20 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <Library className="w-8 h-8 text-archive-gold group-hover:text-archive-text transition-colors" />
            <span className="font-cinzel text-2xl font-bold text-archive-gold tracking-wider group-hover:text-archive-text transition-colors">
              The Grand Archive
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`font-cinzel tracking-widest text-sm uppercase transition-colors hover:text-archive-gold ${location.pathname === "/" ? "text-archive-gold" : "text-archive-text/70"}`}
            >
              Entrance
            </Link>

            <Link
              to="/browse"
              className={`font-cinzel tracking-widest text-sm uppercase transition-colors hover:text-archive-gold ${location.pathname === "/browse" ? "text-archive-gold" : "text-archive-text/70"}`}
            >
              Browse Collections
            </Link>
          </nav>

          <div className="flex items-center gap-6">
            <Link
              to="/browse"
              className="text-archive-text/70 hover:text-archive-gold transition-colors"
              title="Search Archives"
            >
              <Search className="w-5 h-5" />
            </Link>

            <div className="flex items-center gap-4 border-l border-archive-gold/20 pl-6">
              {user ? (
                <>
                  <div className="hidden md:block text-right">
                    <div className="text-sm font-cinzel text-archive-gold">
                      {user.displayName}
                    </div>
                    <div className="text-xs text-archive-text/50 font-lora capitalize">
                      {user.role}
                    </div>
                  </div>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="text-archive-text/70 hover:text-archive-gold transition-colors"
                      title="Head Archivist Desk"
                    >
                      <Settings className="w-5 h-5" />
                    </Link>
                  )}

                  <button
                    onClick={handleLogout}
                    className="text-archive-text/70 hover:text-archive-gold transition-colors"
                    title="Depart Archives"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <Link
                  to="/auth"
                  className="flex items-center gap-2 text-archive-text/70 hover:text-archive-gold transition-colors font-cinzel text-sm uppercase tracking-wider"
                >
                  <User className="w-4 h-4" />
                  <span>Identify</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default LibraryHeader;
