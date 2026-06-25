import { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Plus, Trash2, Edit2, X } from 'lucide-react';
import type { Transaccion } from '../types';

const formatCurrency = (value: number) => 
  new Intl.NumberFormat('es-DO', { style: 'currency', currency: 'DOP' }).format(value);

export const TransaccionesPage = () => {
  const { periodoActual, transacciones, addTransaccion, updateTransaccion, deleteTransaccion, getSaldoActual } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<{ fecha: string; descripcion: string; categoria: string; ct: 'Recibido' | 'Principal' | 'Otra'; entrada: string; salida: string }>({ fecha: '', descripcion: '', categoria: '', ct: 'Recibido', entrada: '', salida: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!periodoActual) return;
    
    const transaccion: Transaccion = {
      id: editingId || Date.now().toString(),
      periodo_id: periodoActual.id,
      fecha: form.fecha,
      descripcion: form.descripcion,
      categoria: form.categoria,
      ct: form.ct,
      entrada: parseFloat(form.entrada) || 0,
      salida: parseFloat(form.salida) || 0,
    };

    if (editingId) {
      updateTransaccion(transaccion);
    } else {
      addTransaccion(transaccion);
    }
    setForm({ fecha: '', descripcion: '', categoria: '', ct: 'Recibido', entrada: '', salida: '' });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (t: Transaccion) => {
    setForm({ fecha: t.fecha, descripcion: t.descripcion, categoria: t.categoria, ct: t.ct, entrada: t.entrada.toString(), salida: t.salida.toString() });
    setEditingId(t.id);
    setShowForm(true);
  };

  const handleTransfer = () => {
    if (!periodoActual) return;
    const amount = prompt('Monto a transferir:');
    if (!amount || isNaN(parseFloat(amount))) return;
    
    const salida: Transaccion = {
      id: Date.now().toString(),
      periodo_id: periodoActual.id,
      fecha: new Date().toISOString().split('T')[0],
      descripcion: 'Transferencia a Principal',
      categoria: 'Transferencia',
      ct: 'Recibido',
      entrada: 0,
      salida: parseFloat(amount),
    };
    
    const entrada: Transaccion = {
      id: (Date.now() + 1).toString(),
      periodo_id: periodoActual.id,
      fecha: new Date().toISOString().split('T')[0],
      descripcion: 'Transferencia de Recibido',
      categoria: 'Transferencia',
      ct: 'Principal',
      entrada: parseFloat(amount),
      salida: 0,
    };

    addTransaccion(salida);
    addTransaccion(entrada);
  };

  const totalEntradas = transacciones.reduce((s, t) => s + t.entrada, 0);
  const totalSalidas = transacciones.reduce((s, t) => s + t.salida, 0);
  const saldoInicial = periodoActual?.saldo_inicial_a || 0;

  const ctTotals = { Recibido: { e: 0, s: 0 }, Principal: { e: 0, s: 0 }, Otra: { e: 0, s: 0 } };
  transacciones.forEach(t => { ctTotals[t.ct].e += t.entrada; ctTotals[t.ct].s += t.salida; });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Hoja de Cuentas (S-26)</h2>
          <p className="text-gray-500">Registro de transacciones del período</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleTransfer}>Transferir</Button>
          <Button onClick={() => setShowForm(true)}><Plus className="w-4 h-4 mr-2" />Nueva Transacción</Button>
        </div>
      </div>

      {showForm && (
        <Card className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">{editingId ? 'Editar' : 'Nueva'} Transacción</h3>
            <Button variant="ghost" size="sm" onClick={() => { setShowForm(false); setEditingId(null); setForm({ fecha: '', descripcion: '', categoria: '', ct: 'Recibido', entrada: '', salida: '' }); }}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <input type="date" value={form.fecha} onChange={e => setForm({ ...form, fecha: e.target.value })} className="md:col-span-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" required />
            <input type="text" placeholder="Descripción" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} className="md:col-span-2 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" required />
            <input type="text" placeholder="Categoría" value={form.categoria} onChange={e => setForm({ ...form, categoria: e.target.value })} className="md:col-span-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" required />
            <select value={form.ct} onChange={e => setForm({ ...form, ct: e.target.value as any })} className="md:col-span-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
              <option value="Recibido">Recibido</option>
              <option value="Principal">Principal</option>
              <option value="Otra">Otra</option>
            </select>
            <div className="md:col-span-1 flex gap-2">
              <input type="number" placeholder="Entrada" value={form.entrada} onChange={e => setForm({ ...form, entrada: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
              <input type="number" placeholder="Salida" value={form.salida} onChange={e => setForm({ ...form, salida: e.target.value })} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
            </div>
            <div className="md:col-span-6 flex justify-end gap-2">
              <Button type="button" variant="ghost" onClick={() => { setShowForm(false); setEditingId(null); }}>Cancelar</Button>
              <Button type="submit">{editingId ? 'Actualizar' : 'Guardar'}</Button>
            </div>
          </form>
        </Card>
      )}

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Descripción</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Categoría</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">CT</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Entrada</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Salida</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {transacciones.sort((a, b) => a.fecha.localeCompare(b.fecha)).map(t => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-gray-900">{t.fecha}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{t.descripcion}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{t.categoria}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${t.ct === 'Recibido' ? 'bg-blue-100 text-blue-700' : t.ct === 'Principal' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-600'}`}>
                      {t.ct}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-right text-green-600">{t.entrada ? formatCurrency(t.entrada) : '-'}</td>
                  <td className="px-4 py-3 text-sm text-right text-red-500">{t.salida ? formatCurrency(t.salida) : '-'}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(t)}><Edit2 className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="sm" onClick={() => deleteTransaccion(t.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 font-semibold">
              <tr>
                <td className="px-4 py-3 text-sm text-gray-900" colSpan={4}>Totales</td>
                <td className="px-4 py-3 text-sm text-right text-green-600">{formatCurrency(totalEntradas)}</td>
                <td className="px-4 py-3 text-sm text-right text-red-500">{formatCurrency(totalSalidas)}</td>
                <td></td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-sm text-gray-900" colSpan={4}>Saldo Final (Línea h)</td>
                <td className="px-4 py-3 text-sm text-right text-primary font-bold">{formatCurrency(saldoInicial + totalEntradas - totalSalidas)}</td>
                <td colSpan={2}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(['Recibido', 'Principal', 'Otra'] as const).map(ct => (
          <Card key={ct}>
            <h4 className="font-semibold text-gray-900 mb-2">{ct}</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Entradas:</span><span className="text-green-600">{formatCurrency(ctTotals[ct].e)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Salidas:</span><span className="text-red-500">{formatCurrency(ctTotals[ct].s)}</span></div>
              <div className="border-t pt-2 flex justify-between font-semibold"><span>Saldo:</span><span className="text-primary">{formatCurrency(getSaldoActual(ct))}</span></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};