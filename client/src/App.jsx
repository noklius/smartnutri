import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home, Calculator, Personal, Trainer, Login } from './pages';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg"></div>
                <h1 className="text-2xl font-bold text-gray-800">SmartNutri</h1>
              </div>
              
              <nav className="hidden md:flex space-x-8">
                <Link to="/" className="text-gray-600 hover:text-primary-500 font-medium">Главная</Link>
                <Link to="/calculator" className="text-gray-600 hover:text-primary-500 font-medium">Калькулятор</Link>
                <Link to="/personal" className="text-gray-600 hover:text-primary-500 font-medium">Для себя</Link>
                <Link to="/trainer" className="text-gray-600 hover:text-primary-500 font-medium">Для тренера</Link>
              </nav>
              
              <div className="flex items-center space-x-4">
                <Link to="/login" className="btn-secondary">Войти</Link>
                <Link to="/personal" className="btn-primary">Начать бесплатно</Link>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/personal" element={<Personal />} />
            <Route path="/trainer" element={<Trainer />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white mt-16">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">SmartNutri</h3>
                <p className="text-gray-400">Умные планы питания для здоровья и фитнеса</p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Продукт</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Калькулятор КБЖУ</a></li>
                  <li><a href="#" className="hover:text-white">Планы питания</a></li>
                  <li><a href="#" className="hover:text-white">Для тренеров</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Компания</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">О нас</a></li>
                  <li><a href="#" className="hover:text-white">Контакты</a></li>
                  <li><a href="#" className="hover:text-white">Политика конфиденциальности</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Контакты</h4>
                <p className="text-gray-400">support@smartnutri.ru</p>
                <p className="text-gray-400">+7 (999) 123-45-67</p>
              </div>
            </div>
            
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
              <p>© 2024 SmartNutri. Все права защищены.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;