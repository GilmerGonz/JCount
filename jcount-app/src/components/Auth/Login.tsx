import { useState } from 'react';
import { useApp } from '../../hooks/useApp';
import { Wallet, LogIn, Loader2 } from 'lucide-react';

export const Login = () => {
  const { login } = useApp();
  const [email, setEmail] = useState('admin@jcount.app');
  const [password, setPassword] = useState('admin123');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await login(email, password);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center bg-[#FAFAFA] overflow-hidden">
      {/* Background Decorators */}
      <div className="absolute top-1/4 -left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute top-1/3 -right-10 w-72 h-72 bg-primary-light rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-primary-dark rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>

      {/* Glass Card Container */}
      <div className="glass-card relative z-10 w-full max-w-md mx-4 p-8 rounded-3xl animate-fade-in shadow-2xl">
        <div className="flex flex-col items-center justify-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mb-4 shadow-lg transform transition-transform hover:scale-105">
            <Wallet className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">JCount</h1>
          <p className="text-sm font-medium text-primary mt-1">Ecosistema Gestor de tu Congregación</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="stagger-1 animate-fade-in">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="email">
              Correo Electrónico
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
              placeholder="secretario@jcount.app"
              required
            />
          </div>

          <div className="stagger-2 animate-fade-in">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="stagger-3 animate-fade-in w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-light text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <span>Ingresar al Sistema</span>
                <LogIn className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center stagger-4 animate-fade-in">
          <p className="text-xs text-gray-500 font-medium">
            Acceso seguro y protegido • JCount
          </p>
        </div>
      </div>
    </div>
  );
};
