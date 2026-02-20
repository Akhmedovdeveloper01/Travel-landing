import { Calendar, Star, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

const tours = [
  {
    id: 'alpine',
    images: [
      'https://images.unsplash.com/photo-1673505413397-0cd0dc4f5854?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGFkdmVudHVyZSUyMHRyYXZlbCUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzE0OTE2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    duration: 7,
    price: 1299,
    rating: 4.9,
    featured: true,
  },
  {
    id: 'tropical',
    images: [
      'https://images.unsplash.com/photo-1609097172762-1faf6cc8a0d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwdHVycXVvaXNlJTIwd2F0ZXJ8ZW58MXx8fHwxNzcxNDkzOTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    duration: 5,
    price: 1599,
    rating: 4.8,
    featured: false,
  },
  {
    id: 'desert',
    images: [
      'https://images.unsplash.com/photo-1599220191013-71404f71e8df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBzYW5kJTIwZHVuZXMlMjBzdW5zZXR8ZW58MXx8fHwxNzcxNTcxNDk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    duration: 4,
    price: 999,
    rating: 4.7,
    featured: false,
  },
  {
    id: 'cultural',
    images: [
      'https://images.unsplash.com/photo-1682270073849-7ae39cc14190?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwaGlzdG9yaWNhbCUyMGFyY2hpdGVjdHVyZSUyMG1vbnVtZW50fGVufDF8fHx8MTc3MTU3MTQ5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
    duration: 6,
    price: 1199,
    rating: 4.9,
    featured: false,
  },
];

export function TourPackages() {
  const { t } = useLanguage();

  return (
    <section id="tours" className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('tours.title')}
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t('tours.subtitle')}
          </p>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="group bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Featured Badge */}
              {tour.featured && (
                <div className="relative">
                  <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                    <Sparkles className="w-4 h-4" />
                    {t('tours.featured')}
                  </div>
                </div>
              )}

              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={tour.images[0]}
                  alt={t(`tour.${tour.id}.name`)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {t(`tour.${tour.id}.name`)}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {t(`tour.${tour.id}.desc`)}
                </p>

                {/* Details */}
                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>{tour.duration} {t('tours.days')}</span>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{tour.rating}</span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div>
                    <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                      ${tour.price}
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg">
                    {t('tours.bookNow')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
