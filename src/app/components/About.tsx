import { Award, Users, MapPin, PackageCheck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const stats = [
  {
    key: 'years',
    value: '10+',
    icon: Award,
  },
  {
    key: 'clients',
    value: '5000+',
    icon: Users,
  },
  {
    key: 'destinations',
    value: '100+',
    icon: MapPin,
  },
  {
    key: 'tours',
    value: '250+',
    icon: PackageCheck,
  },
];

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 lg:py-24 bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {t('about.title')}
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            {t('about.subtitle')}
          </p>
          <p className="text-base lg:text-lg text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            {t('about.text')}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.key}
                className="bg-white dark:bg-gray-800 rounded-3xl p-6 lg:p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm lg:text-base text-gray-600 dark:text-gray-400">
                  {t(`about.${stat.key}`)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
