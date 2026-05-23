import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useMyBookings, useUpdateBookingStatus } from '../hooks/useBooking.js';
import { formatDate } from '../../../utils/formatDate.js';
import { formatCurrency } from '../../../utils/formatCurrency.js';

const STATUS_COLORS = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
  COMPLETED: 'bg-gray-100 text-gray-700',
};

export default function MyBookingsPage() {
  const [status, setStatus] = useState('');
  const { data, isLoading } = useMyBookings({ status: status || undefined });
  const { mutate: updateStatus } = useUpdateBookingStatus();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Bookings</h1>

        <div className="flex gap-2 mb-6">
          {['', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition ${
                status === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200'
              }`}
            >
              {s || 'All'}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => <div key={i} className="bg-white rounded-xl h-24 animate-pulse" />)}
          </div>
        ) : (
          <div className="space-y-4">
            {data?.bookings?.map((booking) => (
              <div key={booking.id} className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">{booking.service.title}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {formatDate(booking.date)} at {booking.startTime}
                  </p>
                  <p className="text-sm font-medium text-gray-700 mt-1">{formatCurrency(booking.totalPrice)}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${STATUS_COLORS[booking.status]}`}>
                    {booking.status}
                  </span>
                  {booking.status === 'PENDING' && (
                    <button
                      onClick={() => updateStatus({ id: booking.id, status: 'CANCELLED' })}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
            {data?.bookings?.length === 0 && (
              <p className="text-center text-gray-400 py-16">No bookings yet</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
