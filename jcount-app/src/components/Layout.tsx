import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { LayoutDashboard, Receipt, FileText, PieChart, Settings, Wallet } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transacciones', icon: Receipt, label: 'Transacciones' },
  { to: '/conciliacion', icon: FileText, label: 'Conciliación' },
  { to: '/reportes', icon: PieChart, label: 'Reportes' },
  { to: '/configuracion', icon: Settings, label: 'Configuración' },
];

export const Layout = ({ children }: LayoutProps) => {
  const { logout } = useApp();
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <header className="glass sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">JCount</h1>
              <p className="text-xs text-gray-500">Gestión Contable</p>
            </div>
          </div>
          <nav className="flex items-center gap-2">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            ))}
            <button
              onClick={() => logout()}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all text-red-600 hover:bg-red-50 ml-2"
            >
              Cerrar Sesión
            </button>
          </nav>
        </div>
      </header>
      <main className="max-w-7xl mx-auto p-6">
        {children}
      </main>
    </div>
  );
};