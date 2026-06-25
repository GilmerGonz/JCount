import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './hooks/useApp';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { TransaccionesPage } from './pages/Transacciones';
import { ConciliacionPage } from './pages/Conciliacion';
import { ReportesPage } from './pages/Reportes';
import { ConfiguracionPage } from './pages/Configuracion';
import { Login } from './components/Auth/Login';

// Extraemos un componente interno para poder usar el hook `useApp`
function AppRouter() {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transacciones" element={<TransaccionesPage />} />
          <Route path="/conciliacion" element={<ConciliacionPage />} />
          <Route path="/reportes" element={<ReportesPage />} />
          <Route path="/configuracion" element={<ConfiguracionPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}

export default App;