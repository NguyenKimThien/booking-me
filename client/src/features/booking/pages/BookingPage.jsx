import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { useServiceDetail } from '../../service/hooks/useServices.js';
import { useAvailableSlots, useCreateBooking } from '../hooks/useBooking.js';
import { formatCurrency } from '../../../utils/formatCurrency.js';

export default function BookingPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [notes, setNotes] = useState('');

  const { data: service } = useServiceDetail(serviceId);
  const { data: slots = [], isLoading: slotsLoading } = useAvailableSlots(serviceId, selectedDate);
  const { mutate: createBooking, isPending } = useCreateBooking();

  const handleBook = () => {
    if (!selectedSlot) return;
    createBooking(
      { serviceId, date: selectedDate, startTime: selectedSlot, notes },
      { onSuccess: () => navigate('/my-bookings') }
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Book Appointment</h1>
        {service && (
          <p className="text-gray-500 mb-6">{service.title} — {formatCurrency(service.price)}</p>
        )}

        <div className="bg-white rounded-2xl shadow-sm p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              min={format(new Date(), 'yyyy-MM-dd')}
              onChange={(e) => { setSelectedDate(e.target.value); setSelectedSlot(null); }}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
            {slotsLoading ? (
              <p className="text-gray-400 text-sm">Loading slots...</p>
            ) : slots.length === 0 ? (
              <p className="text-gray-400 text-sm">No availability on this date</p>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {slots.map((slot) => (
                  <button
                    key={slot.time}
                    disabled={!slot.available}
                    onClick={() => setSelectedSlot(slot.time)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium border transition ${
                      selectedSlot === slot.time
                        ? 'bg-blue-600 text-white border-blue-600'
                        : slot.available
                        ? 'border-gray-200 hover:border-blue-300 text-gray-700'
                        : 'border-gray-100 text-gray-300 cursor-not-allowed bg-gray-50'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Any special requests..."
            />
          </div>

          <button
            onClick={handleBook}
            disabled={!selectedSlot || isPending}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {isPending ? 'Booking...' : `Confirm Booking — ${selectedSlot || '—'}`}
          </button>
        </div>
      </div>
    </div>
  );
}
