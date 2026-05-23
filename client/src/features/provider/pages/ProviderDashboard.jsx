import { Link } from 'react-router-dom';
import { Calendar, Briefcase, TrendingUp } from 'lucide-react';
import { useProviderBookings } from '../hooks/useProvider.js';
import { useMyServices } from '../../service/hooks/useServices.js';
import { formatDate } from '../../../utils/formatDate.js';
import { formatCurrency } from '../../../utils/formatCurrency.js';
import { useLogout } from '../../auth/hooks/useAuth.js';

const STATUS_COLORS = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
  COMPLETED: 'bg-gray-100 text-gray-700',
};

export default function ProviderDashboard() {
  const { data: bookingsData } = useProviderBookings({ limit: 5 });
  const { data: services = [] } = useMyServices();
  const logout = useLogout();

  const totalRevenue = bookingsData?.bookings
    ?.filter((b) => b.status === 'COMPLETED')
    .reduce((sum, b) => sum + b.totalPrice, 0) ?? 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600">BookMe</span>
          <div className="flex items-center gap-4">
            <Link to="/dashboard/services" className="text-sm text-gray-600 hover:text-blue-600">My Services</Link>
            <Link to="/" className="text-sm text-gray-600 hover:text-blue-600">Explore</Link>
            <button onClick={logout} className="text-sm text-gray-500 hover:text-red-500">Logout</button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Provider Dashboard</h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg"><Briefcase className="w-5 h-5 text-blue-600" /></div>
            <div>
              <p className="text-sm text-gray-500">Active Services</p>
              <p className="text-xl font-bold">{services.length}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg"><Calendar className="w-5 h-5 text-green-600" /></div>
            <div>
              <p className="text-sm text-gray-500">Total Bookings</p>
              <p className="text-xl font-bold">{bookingsData?.total ?? 0}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg"><TrendingUp className="w-5 h-5 text-purple-600" /></div>
            <div>
              <p className="text-sm text-gray-500">Revenue</p>
              <p className="text-xl font-bold">{formatCurrency(totalRevenue)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Recent Bookings</h2>
          </div>
          <div className="space-y-3">
            {bookingsData?.bookings?.map((b) => (
              <div key={b.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div>
                  <p className="font-medium text-sm">{b.customer.name}</p>
                  <p className="text-xs text-gray-400">{b.service.title} · {formatDate(b.date)} {b.startTime}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${STATUS_COLORS[b.status]}`}>{b.status}</span>
                  <span className="text-sm font-medium">{formatCurrency(b.totalPrice)}</span>
                </div>
              </div>
            ))}
            {!bookingsData?.bookings?.length && (
              <p className="text-gray-400 text-sm text-center py-8">No bookings yet</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
