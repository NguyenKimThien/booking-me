import { useParams, Link } from 'react-router-dom';
import { Clock, DollarSign, Star, ArrowLeft } from 'lucide-react';
import { useServiceDetail } from '../hooks/useServices.js';
import { formatCurrency } from '../../../utils/formatCurrency.js';
import { useAuthStore } from '../../../store/authStore.js';

export default function ServiceDetailPage() {
  const { id } = useParams();
  const { data: service, isLoading } = useServiceDetail(id);
  const { user } = useAuthStore();

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!service) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500">Service not found</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to explore
        </Link>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="h-56 bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
            <span className="text-6xl">📅</span>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">{service.category}</span>
                <h1 className="text-2xl font-bold text-gray-900 mt-2">{service.title}</h1>
                <p className="text-gray-500 mt-1">by {service.provider?.name}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(service.price)}</p>
                <p className="text-sm text-gray-400 flex items-center gap-1 justify-end mt-1">
                  <Clock className="w-4 h-4" />{service.duration} min
                </p>
              </div>
            </div>

            <p className="text-gray-600 mt-4">{service.description}</p>

            {user?.role === 'CUSTOMER' && (
              <Link
                to={`/book/${service.id}`}
                className="mt-6 inline-block w-full text-center bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition"
              >
                Book Now
              </Link>
            )}
            {!user && (
              <Link
                to="/login"
                className="mt-6 inline-block w-full text-center bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition"
              >
                Sign in to Book
              </Link>
            )}
          </div>
        </div>

        {service.reviews?.length > 0 && (
          <div className="mt-6 bg-white rounded-2xl shadow-sm p-6">
            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              Reviews ({service._count?.reviews})
            </h2>
            <div className="space-y-4">
              {service.reviews.map((review) => (
                <div key={review.id} className="border-b pb-4 last:border-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{review.author.name}</span>
                    <span className="text-yellow-400">{'★'.repeat(review.rating)}</span>
                  </div>
                  <p className="text-sm text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
