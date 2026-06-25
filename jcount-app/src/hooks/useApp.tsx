import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Periodo, Transaccion, Conciliacion, User } from '../types';
import { loadData, saveData, type AppData } from '../utils/storage';

interface AppContextType {
  periodoActual: Periodo | null;
  transacciones: Transaccion[];
  todasTransacciones: Transaccion[];
  todosPeriodos: Periodo[];
  conciliacion: Conciliacion | null;
  user: User;
  setPeriodoActual: (p: Periodo) => void;
  addTransaccion: (t: Transaccion) => void;
  updateTransaccion: (t: Transaccion) => void;
  deleteTransaccion: (id: string) => void;
  setConciliacion: (c: Conciliacion) => void;
  getSaldoActual: (ct: 'Recibido' | 'Principal' | 'Otra') => number;
  getTotalesMensuales: () => { ingresos: number; gastos: number; saldo: number };
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<AppData>({ periodos: [], transacciones: [], conciliaciones: [] });
  const [periodoActual, setPeriodoActual] = useState<Periodo | null>(null);
  const [transacciones, setTransacciones] = useState<Transaccion[]>([]);
  const [todasTransacciones, setTodasTransacciones] = useState<Transaccion[]>([]);
  const [todosPeriodos, setTodosPeriodos] = useState<Periodo[]>([]);
  const [conciliacion, setConciliacion] = useState<Conciliacion | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user] = useState<User>({
    id: '1',
    email: 'user@jcount.app',
    role: 'Siervo de Cuentas',
    congregacion: 'Congregación Central',
  });

  useEffect(() => {
    const loaded = loadData();
    setData(loaded);
    setTodosPeriodos(loaded.periodos);
    setTodasTransacciones(loaded.transacciones);
    if (loaded.periodos.length > 0) {
      setPeriodoActual(loaded.periodos[0]);
      setTransacciones(loaded.transacciones.filter(t => t.periodo_id === loaded.periodos[0].id));
      const conc = loaded.conciliaciones.find(c => c.periodo_id === loaded.periodos[0].id);
      if (conc) setConciliacion(conc);
    }
  }, []);

  useEffect(() => {
    if (periodoActual) {
      const ps = todosPeriodos.map(p => p.id === periodoActual.id ? periodoActual : p);
      if (!ps.find(p => p.id === periodoActual.id)) ps.push(periodoActual);
      saveData({ 
        periodos: ps, 
        transacciones: todasTransacciones, 
        conciliaciones: conciliacion ? [{ ...conciliacion, periodo_id: periodoActual.id }] : data.conciliaciones 
      });
    }
  }, [periodoActual, transacciones, todasTransacciones, todosPeriodos, conciliacion, data.conciliaciones]);

  const addTransaccion = (t: Transaccion) => {
    setTransacciones(prev => [...prev, t]);
    setTodasTransacciones(prev => [...prev, t]);
  };

  const updateTransaccion = (t: Transaccion) => {
    setTransacciones(prev => prev.map(tr => tr.id === t.id ? t : tr));
    setTodasTransacciones(prev => prev.map(tr => tr.id === t.id ? t : tr));
  };

  const deleteTransaccion = (id: string) => {
    setTransacciones(prev => prev.filter(t => t.id !== id));
    setTodasTransacciones(prev => prev.filter(t => t.id !== id));
  };

  const getSaldoActual = (ct: 'Recibido' | 'Principal' | 'Otra') => {
    const saldoInicial = periodoActual?.saldo_inicial_a || 0;
    const delPeriodo = transacciones.filter(t => t.ct === ct);
    const entradas = delPeriodo.reduce((sum, t) => sum + t.entrada, 0);
    const salidas = delPeriodo.reduce((sum, t) => sum + t.salida, 0);
    return saldoInicial + entradas - salidas;
  };

  const getTotalesMensuales = () => {
    const ingresos = transacciones.reduce((sum, t) => sum + t.entrada, 0);
    const gastos = transacciones.reduce((sum, t) => sum + t.salida, 0);
    const saldo = getSaldoActual('Principal');
    return { ingresos, gastos, saldo };
  };

  const login = async (email: string, pass: string) => {
    // Simular un retraso de red
    await new Promise(resolve => setTimeout(resolve, 1000));
    if(email === 'admin@jcount.app' && pass === 'admin123') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AppContext.Provider value={{ 
        periodoActual, transacciones, todasTransacciones, todosPeriodos, conciliacion, user, 
        setPeriodoActual, addTransaccion, updateTransaccion, deleteTransaccion, setConciliacion, getSaldoActual, getTotalesMensuales,
        isAuthenticated, login, logout
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};