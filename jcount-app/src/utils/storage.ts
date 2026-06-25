import type { Periodo, Transaccion, Conciliacion } from '../types';

const STORAGE_KEY = 'jcount_data';

export interface AppData {
  periodos: Periodo[];
  transacciones: Transaccion[];
  conciliaciones: Conciliacion[];
}

export const loadData = (): AppData => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return getInitialData();
};

export const saveData = (data: AppData): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const getInitialData = (): AppData => {
  const periodoActual = {
    id: '1',
    mes: new Date().getMonth() + 1,
    año: new Date().getFullYear(),
    congregacion: 'Congregación Central',
    ciudad: 'Santo Domingo',
    saldo_inicial_a: 15000,
  };

  const transacciones: Transaccion[] = [
    { id: '1', periodo_id: '1', fecha: '2026-04-01', descripcion: 'Ofrenda Domenical', categoria: 'Ofrendas', ct: 'Recibido', entrada: 2500, salida: 0 },
    { id: '2', periodo_id: '1', fecha: '2026-04-02', descripcion: 'Aseo Local', categoria: 'Gastos', ct: 'Principal', entrada: 0, salida: 350 },
    { id: '3', periodo_id: '1', fecha: '2026-04-03', descripcion: 'Ofrenda Reunión Medianos', categoria: 'Ofrendas', ct: 'Recibido', entrada: 800, salida: 0 },
    { id: '4', periodo_id: '1', fecha: '2026-04-05', descripcion: 'Materiales de Oficina', categoria: 'Gastos', ct: 'Principal', entrada: 0, salida: 450 },
    { id: '5', periodo_id: '1', fecha: '2026-04-07', descripcion: 'Ofrenda Reunión Grande', categoria: 'Ofrendas', ct: 'Recibido', entrada: 3200, salida: 0 },
    { id: '6', periodo_id: '1', fecha: '2026-04-10', descripcion: 'Transferencia a Principal', categoria: 'Transferencia', ct: 'Recibido', entrada: 0, salida: 2000 },
    { id: '7', periodo_id: '1', fecha: '2026-04-10', descripcion: 'Transferencia de Recibido', categoria: 'Transferencia', ct: 'Principal', entrada: 2000, salida: 0 },
    { id: '8', periodo_id: '1', fecha: '2026-04-12', descripcion: 'Luz Eléctrica', categoria: 'Servicios', ct: 'Principal', entrada: 0, salida: 1200 },
    { id: '9', periodo_id: '1', fecha: '2026-04-15', descripcion: 'Ofrenda Cena del Señor', categoria: 'Ofrendas', ct: 'Recibido', entrada: 1800, salida: 0 },
    { id: '10', periodo_id: '1', fecha: '2026-04-18', descripcion: 'Mantenimiento A/C', categoria: 'Gastos', ct: 'Principal', entrada: 0, salida: 800 },
  ];

  return {
    periodos: [periodoActual],
    transacciones,
    conciliaciones: [],
  };
};