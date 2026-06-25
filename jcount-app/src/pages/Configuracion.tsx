import { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Card, CardHeader } from '../components/Card';
import { Button } from '../components/Button';
import { User, Building, Save, CalendarPlus } from 'lucide-react';

export const ConfiguracionPage = () => {
  const { user, periodoActual, setPeriodoActual, getSaldoActual } = useApp();
  const [form, setForm] = useState({
    congregacion: periodoActual?.congregacion || '',
    ciudad: periodoActual?.ciudad || '',
    saldoInicial: periodoActual?.saldo_inicial_a.toString() || '',
    mes: periodoActual?.mes.toString() || '',
    año: periodoActual?.año.toString() || '',
  });

  const handleSave = () => {
    if (periodoActual) {
      setPeriodoActual({
        ...periodoActual,
        congregacion: form.congregacion,
        ciudad: form.ciudad,
        saldo_inicial_a: parseFloat(form.saldoInicial) || 0,
        mes: parseInt(form.mes) || 1,
        año: parseInt(form.año) || 2026,
      });
      alert('Configuración guardada');
    }
  };

  const handleReset = () => {
    if (confirm('¿Está seguro de resetear todos los datos? Esta acción no se puede deshacer.')) {
      localStorage.removeItem('jcount_data');
      window.location.reload();
    }
  };

  const handleNuevoMes = () => {
    if (!periodoActual) return;
    if (confirm('¿Está seguro de cerrar este mes y crear uno nuevo? Esto avanzará al siguiente mes y establecerá el saldo inicial al saldo actual de la cuenta principal.')) {
      const nuevoMes = periodoActual.mes === 12 ? 1 : periodoActual.mes + 1;
      const nuevoAno = periodoActual.mes === 12 ? periodoActual.año + 1 : periodoActual.año;
      const saldoFinal = getSaldoActual('Principal');
      
      const nuevoPeriodo = {
        ...periodoActual,
        id: Date.now().toString(),
        mes: nuevoMes,
        año: nuevoAno,
        saldo_inicial_a: saldoFinal
      };
      
      setPeriodoActual(nuevoPeriodo);
      alert(`Nuevo mes (${nuevoMes}/${nuevoAno}) creado con saldo inicial de ${saldoFinal}`);
      window.location.href = '/';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Configuración</h2>
        <p className="text-gray-500">Administrar cuenta y preferencias</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Información de Usuario" subtitle="Datos de la cuenta actual" icon={<User className="w-5 h-5 text-primary" />} />
          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value={user.email} disabled className="w-full px-4 py-2 bg-gray-50 border rounded-lg text-gray-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
              <input type="text" value={user.role} disabled className="w-full px-4 py-2 bg-gray-50 border rounded-lg text-gray-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Congregación</label>
              <input type="text" value={user.congregacion} disabled className="w-full px-4 py-2 bg-gray-50 border rounded-lg text-gray-500" />
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Datos de la Congregación" subtitle="Configuración del período actual" icon={<Building className="w-5 h-5 text-primary" />} />
          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
              <input type="text" value={form.congregacion} onChange={e => setForm({ ...form, congregacion: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
              <input type="text" value={form.ciudad} onChange={e => setForm({ ...form, ciudad: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mes</label>
                <input type="number" value={form.mes} onChange={e => setForm({ ...form, mes: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" min="1" max="12" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Año</label>
                <input type="number" value={form.año} onChange={e => setForm({ ...form, año: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Saldo Inicial (Línea a)</label>
              <input type="number" value={form.saldoInicial} onChange={e => setForm({ ...form, saldoInicial: e.target.value })} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
            </div>
            <div className="flex justify-end pt-2">
              <Button onClick={handleSave}><Save className="w-4 h-4 mr-2" />Guardar Cambios</Button>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Gestión de Datos y Períodos" subtitle="Administrar datos locales y ciclos" />
        <div className="mt-4 space-y-4">
          <div className="p-4 bg-gray-50 rounded-xl">
            <h4 className="font-medium text-gray-900 mb-2">Nuevo Mes</h4>
            <p className="text-sm text-gray-500 mb-3">Cierra el mes actual e inicia uno nuevo arrastrando el saldo final principal.</p>
            <Button onClick={handleNuevoMes}><CalendarPlus className="w-4 h-4 mr-2" />Crear Nuevo Mes</Button>
          </div>
          <div className="p-4 bg-red-50 rounded-xl border border-red-100">
            <h4 className="font-medium text-red-900 mb-2">Resetear Datos</h4>
            <p className="text-sm text-red-600 mb-3">Elimina todos los datos locales y comienza desde cero.</p>
            <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-100" onClick={handleReset}>Resetear Todo</Button>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl">
            <h4 className="font-medium text-gray-900 mb-2">Acerca de JCount</h4>
            <p className="text-sm text-gray-500">Versión 1.0.0 - MVP Local</p>
            <p className="text-xs text-gray-400 mt-1">Desarrollado para gestión contable de congregaciones</p>
          </div>
        </div>
      </Card>
    </div>
  );
};