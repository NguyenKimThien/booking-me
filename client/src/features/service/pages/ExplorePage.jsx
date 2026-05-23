import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useServices } from '../hooks/useServices.js';
import { useDebounce } from '../../../hooks/useDebounce.js';
import { formatCurrency } from '../../../utils/formatCurrency.js';
import { useAuthStore } from '../../../store/authStore.js';
import { useLogout } from '../../auth/hooks/useAuth.js';

const CATEGORIES = ['All', 'Beauty', 'Health', 'Fitness', 'Education', 'Home', 'Tech'];

export default function ExplorePage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const debouncedSearch = useDebounce(search, 400);
  const { user } = useAuthStore();
  const logout = useLogout();

  const { data, isLoading } = useServices({
    search: debouncedSearch || undefined,
    category: category || undefined,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-blue-600">BookMe</Link>
          <div className="flex items-center gap-3">
            {user ? (
              <>
                {user.role === 'PROVIDER' && (
                  <Link to="/dashboard" className="text-sm text-gray-600 hover:text-blue-600">Dashboard</Link>
                )}
                {user.role === 'CUSTOMER' && (
                  <Link to="/my-bookings" className="text-sm text-gray-600 hover:text-blue-600">My Bookings</Link>
                )}
                <button onClick={logout} className="text-sm text-gray-500 hover:text-red-500">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm text-gray-600 hover:text-blue-600">Sign in</Link>
                <Link to="/register" className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700">Get started</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Find & book services</h1>
          <div className="relative max-w-lg">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search services..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat === 'All' ? '' : cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                (cat === 'All' ? !category : category === cat)
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border hover:border-blue-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-64 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.services?.map((service) => (
              <Link key={service.id} to={`/services/${service.id}`} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden group">
                <div className="h-40 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                  <span className="text-4xl">📅</span>
                </div>
                <div className="p-4">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{service.category}</span>
                  <h3 className="font-semibold text-gray-900 mt-2 group-hover:text-blue-600 transition">{service.title}</h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{service.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-bold text-gray-900">{formatCurrency(service.price)}</span>
                    <span className="text-sm text-gray-400">{service.duration} min</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">by {service.provider?.name}</p>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!isLoading && data?.services?.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">No services found</p>
          </div>
        )}
      </main>
    </div>
  );
}
