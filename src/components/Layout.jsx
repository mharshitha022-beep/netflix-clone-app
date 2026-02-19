import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { useAuth } from '../context/AuthContext';
import { useDebounce } from '../hooks/useDebounce';

export function Layout() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');
  const debouncedSearch = useDebounce(searchInput, 400);
  const navigate = useNavigate();
  const { logout } = useAuth();

  // Sync search input with URL when on search page
  useEffect(() => {
    const q = searchParams.get('q');
    if (location.pathname === '/search' && q !== null) {
      setSearchInput(q || '');
    }
  }, [location.pathname, searchParams]);

  useEffect(() => {
    const handleLogoutEvent = () => {
      logout();
    };
    window.addEventListener('logout', handleLogoutEvent);
    return () => window.removeEventListener('logout', handleLogoutEvent);
  }, [logout]);

  const handleSearchChange = (value) => {
    setSearchInput(value);
    if (value.trim()) {
      navigate(`/search?q=${encodeURIComponent(value.trim())}`);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#141414] pt-16">
      <Navbar
        searchValue={searchInput}
        onSearchChange={handleSearchChange}
        showSearch={true}
      />
      <main>
        <Outlet context={{ debouncedSearch }} />
      </main>
    </div>
  );
}
