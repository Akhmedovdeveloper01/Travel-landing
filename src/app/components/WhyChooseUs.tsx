import { BadgeDollarSign, Users, HeadphonesIcon, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const features = [
  {
    id: 'price',
    icon: BadgeDollarSign,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'guides',
    icon: Users,
    color: 'from-blue-500 to-purple-500',
  },
  {
    id: 'support',
    icon: HeadphonesIcon,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'booking',
    icon: Shield,
    color: 'from-pink-500 to-orange-500',
  },
];

export function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('whyus.title')}
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t('whyus.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="group relative bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {t(`whyus.${feature.id}.title`)}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {t(`whyus.${feature.id}.desc`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
