import { useApp } from '../hooks/useApp';
import { Card, CardHeader } from '../components/Card';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const formatCurrency = (value: number) => 
  new Intl.NumberFormat('es-DO', { style: 'currency', currency: 'DOP' }).format(value);

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

export const Dashboard = () => {
  const { periodoActual, getSaldoActual, getTotalesMensuales, transacciones } = useApp();
  const totales = getTotalesMensuales();
  
  const saldoRecibido = getSaldoActual('Recibido');
  const saldoPrincipal = getSaldoActual('Principal');
  const saldoOtra = getSaldoActual('Otra');

  const gastoPromedio = 3800;
  const mesesSupervivencia = saldoPrincipal > 0 ? (saldoPrincipal / gastoPromedio).toFixed(1) : '0';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            {meses[(periodoActual?.mes || 1) - 1]} {periodoActual?.año}
          </h2>
          <p className="text-gray-500">{periodoActual?.congregacion} - {periodoActual?.ciudad}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="animate-fade-in stagger-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Saldo Disponible</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(saldoPrincipal)}</p>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                Principal
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="animate-fade-in stagger-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Ingresos del Mes</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(totales.ingresos)}</p>
              <p className="text-xs text-gray-500 mt-1 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                vs mes anterior
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="animate-fade-in stagger-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Gastos del Mes</p>
              <p className="text-2xl font-bold text-red-500">{formatCurrency(totales.gastos)}</p>
              <p className="text-xs text-gray-500 mt-1 flex items-center">
                <TrendingDown className="w-3 h-3 mr-1" />
                vs mes anterior
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
              <ArrowDownRight className="w-6 h-6 text-red-500" />
            </div>
          </div>
        </Card>

        <Card className="animate-fade-in stagger-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Meses de Reserva</p>
              <p className="text-2xl font-bold text-primary">{mesesSupervivencia}</p>
              <p className="text-xs text-gray-500 mt-1">meses restantes</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader title="Saldos por Cuenta" subtitle="Estado actual de cada tipo de cuenta" />
          <div className="space-y-4 mt-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Recibido</p>
                  <p className="text-sm text-gray-500">Fondos pendientes de depósito</p>
                </div>
              </div>
              <p className="text-xl font-bold text-blue-600">{formatCurrency(saldoRecibido)}</p>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Principal</p>
                  <p className="text-sm text-gray-500">Cuenta principal de la congregación</p>
                </div>
              </div>
              <p className="text-xl font-bold text-primary">{formatCurrency(saldoPrincipal)}</p>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-200 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Otra</p>
                  <p className="text-sm text-gray-500">Cuentas auxiliares</p>
                </div>
              </div>
              <p className="text-xl font-bold text-gray-600">{formatCurrency(saldoOtra)}</p>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Actividad Reciente" subtitle="Últimas transacciones" />
          <div className="space-y-3 mt-4">
            {transacciones.slice(-3).reverse().map(t => {
              const isIngreso = t.entrada > 0;
              return (
              <div key={t.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isIngreso ? 'bg-green-100' : 'bg-red-100'}`}>
                  {isIngreso ? (
                    <ArrowUpRight className="w-4 h-4 text-green-600" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{t.descripcion}</p>
                  <p className="text-xs text-gray-500">{t.fecha}</p>
                </div>
                <p className={`text-sm font-medium ${isIngreso ? 'text-green-600' : 'text-red-500'}`}>
                  {isIngreso ? '+' : '-'} {formatCurrency(t.entrada || t.salida)}
                </p>
              </div>
            )})}
            {transacciones.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">No hay transacciones recientes</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};