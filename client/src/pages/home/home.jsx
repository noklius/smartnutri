import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Персональный план питания <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-500">
            созданный специально для вас
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          AI-платформа, которая создает индивидуальные планы питания с учетом ваших целей, 
          предпочтений и образа жизни.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/personal" className="btn-primary text-lg px-8 py-4">
            Начать бесплатно
          </Link>
          <Link to="/calculator" className="btn-secondary text-lg px-8 py-4">
            Попробовать калькулятор
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Почему выбирают SmartNutri?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="text-xl font-bold mb-3">AI-рекомендации</h3>
            <p className="text-gray-600">Умный алгоритм подбирает оптимальное питание на основе ваших данных</p>
          </div>
          
          <div className="card text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Мобильное приложение</h3>
            <p className="text-gray-600">Доступ к плану питания всегда под рукой</p>
          </div>
          
          <div className="card text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👨‍⚕️</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Поддержка экспертов</h3>
            <p className="text-gray-600">Консультации с диетологами и тренерами</p>
          </div>
        </div>
      </section>

      {/* Calculator Preview */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Рассчитайте вашу норму КБЖУ</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Пол</label>
                <select className="input-field">
                  <option>Мужской</option>
                  <option>Женский</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Возраст</label>
                <input type="number" className="input-field" placeholder="30" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Вес (кг)</label>
                <input type="number" className="input-field" placeholder="70" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Рост (см)</label>
                <input type="number" className="input-field" placeholder="175" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Активность</label>
                <select className="input-field">
                  <option>Сидячий образ жизни</option>
                  <option>Легкая активность</option>
                  <option>Умеренная активность</option>
                  <option>Высокая активность</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Цель</label>
                <select className="input-field">
                  <option>Похудение</option>
                  <option>Поддержание веса</option>
                  <option>Набор массы</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <Link to="/calculator" className="btn-primary px-8 py-3 text-lg">
              Полный расчет
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;