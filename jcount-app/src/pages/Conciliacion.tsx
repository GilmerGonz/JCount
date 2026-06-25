import { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Card, CardHeader } from '../components/Card';
import { Button } from '../components/Button';
import { CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';

const formatCurrency = (value: number) => 
  new Intl.NumberFormat('es-DO', { style: 'currency', currency: 'DOP' }).format(value);

export const ConciliacionPage = () => {
  const { periodoActual, conciliacion, setConciliacion, getSaldoActual } = useApp();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    saldoExtracto: '',
    chequesTransito: '',
    depositosPendientes: '',
    ajustes: '',
  });

  const saldoHojaCuentas = getSaldoActual('Principal');
  const saldoConciliado = (parseFloat(form.saldoExtracto) || 0) 
    - (parseFloat(form.chequesTransito) || 0) 
    + (parseFloat(form.depositosPendientes) || 0) 
    + (parseFloat(form.ajustes) || 0);
  
  const estaConciliado = saldoHojaCuentas === saldoConciliado;

  const handleSave = () => {
    if (!periodoActual) return;
    setConciliacion({
      id: Date.now().toString(),
      periodo_id: periodoActual.id,
      saldo_extracto_banco: parseFloat(form.saldoExtracto) || 0,
      cheques_en_transito: parseFloat(form.chequesTransito) || 0,
      depositos_pendientes: parseFloat(form.depositosPendientes) || 0,
      ajustes: parseFloat(form.ajustes) || 0,
      saldo_conciliado: saldoConciliado,
    });
    alert('Conciliación guardada correctamente');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Conciliación Bancaria (S-26 Pág. 2)</h2>
        <p className="text-gray-500">Asistente para conciliar el saldo del banco con la hoja de cuentas</p>
      </div>

      <div className="flex items-center gap-4 mb-6">
        {[1, 2, 3].map(s => (
          <div key={s} className={`flex items-center gap-2 ${step >= s ? 'text-primary' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= s ? 'bg-primary text-white' : 'bg-gray-200'}`}>{s}</div>
            <span className="text-sm font-medium">
              {s === 1 ? 'Saldo Banco' : s === 2 ? 'Ajustes' : 'Validar'}
            </span>
            {s < 3 && <ArrowRight className="w-4 h-4 text-gray-300" />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <Card className="animate-fade-in">
          <CardHeader title="Paso 1: Saldo del Extracto Bancario" subtitle="Ingrese el saldo que aparece en el extract" />
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Saldo del Extracto (a)</label>
              <input
                type="number"
                value={form.saldoExtracto}
                onChange={e => setForm({ ...form, saldoExtracto: e.target.value })}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="0.00"
              />
            </div>
            <div className="flex justify-end">
              <Button onClick={() => setStep(2)}>Siguiente <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </div>
          </div>
        </Card>
      )}

      {step === 2 && (
        <Card className="animate-fade-in">
          <CardHeader title="Paso 2: Ajustes de Conciliación" subtitle="Complete los siguientes ajustes" />
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cheques en Tránsito (b)</label>
              <input
                type="number"
                value={form.chequesTransito}
                onChange={e => setForm({ ...form, chequesTransito: e.target.value })}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Depósitos Pendientes (c)</label>
              <input
                type="number"
                value={form.depositosPendientes}
                onChange={e => setForm({ ...form, depositosPendientes: e.target.value })}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Otros Ajustes (d)</label>
              <input
                type="number"
                value={form.ajustes}
                onChange={e => setForm({ ...form, ajustes: e.target.value })}
                className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="0.00"
              />
            </div>
          </div>
          <div className="flex justify-between mt-6">
            <Button variant="ghost" onClick={() => setStep(1)}>Atrás</Button>
            <Button onClick={() => setStep(3)}>Validar <ArrowRight className="w-4 h-4 ml-2" /></Button>
          </div>
        </Card>
      )}

      {step === 3 && (
        <Card className="animate-fade-in">
          <CardHeader title="Paso 3: Validación de Conciliación" subtitle="Verifique que los saldos coincidan" />
          
          <div className="mt-6 space-y-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <h4 className="font-medium text-gray-900 mb-3">Cálculo de Conciliación</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Saldo Extracto (a):</span><span>{formatCurrency(parseFloat(form.saldoExtracto) || 0)}</span></div>
                <div className="flex justify-between text-red-500"><span>- Cheques en Tránsito (b):</span><span>{formatCurrency(parseFloat(form.chequesTransito) || 0)}</span></div>
                <div className="flex justify-between text-green-600"><span>+ Depósitos Pendientes (c):</span><span>{formatCurrency(parseFloat(form.depositosPendientes) || 0)}</span></div>
                <div className="flex justify-between text-blue-600"><span>+ Otros Ajustes (d):</span><span>{formatCurrency(parseFloat(form.ajustes) || 0)}</span></div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Saldo Conciliado:</span>
                  <span>{formatCurrency(saldoConciliado)}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <h4 className="font-medium text-gray-900 mb-3">Comparación con Hoja de Cuentas</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Saldo Hoja de Cuentas (h):</span><span>{formatCurrency(saldoHojaCuentas)}</span></div>
                <div className="flex justify-between"><span>Saldo Conciliado:</span><span>{formatCurrency(saldoConciliado)}</span></div>
                <div className={`flex justify-between font-bold p-2 rounded-lg ${estaConciliado ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  <span>Diferencia:</span>
                  <span className="flex items-center gap-2">
                    {estaConciliado ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                    {formatCurrency(Math.abs(saldoHojaCuentas - saldoConciliado))}
                  </span>
                </div>
              </div>
            </div>

            {!estaConciliado && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm text-red-700">⚠️ Los saldos no coinciden. Revise los ajustes e intente nuevamente.</p>
              </div>
            )}

            <div className="flex justify-between mt-6">
              <Button variant="ghost" onClick={() => setStep(2)}>Atrás</Button>
              <Button onClick={handleSave} disabled={!estaConciliado}>Guardar Conciliación</Button>
            </div>
          </div>
        </Card>
      )}

      {conciliacion && (
        <Card>
          <CardHeader title="Conciliación Actual" subtitle={`Período: ${periodoActual?.mes}/${periodoActual?.año}`} />
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-500">Saldo Extracto</p>
              <p className="text-lg font-bold text-gray-900">{formatCurrency(conciliacion.saldo_extracto_banco)}</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-500">Cheques Tránsito</p>
              <p className="text-lg font-bold text-gray-900">{formatCurrency(conciliacion.cheques_en_transito)}</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-500">Dep. Pendientes</p>
              <p className="text-lg font-bold text-gray-900">{formatCurrency(conciliacion.depositos_pendientes)}</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-sm text-gray-500">Saldo Conciliado</p>
              <p className="text-lg font-bold text-primary">{formatCurrency(conciliacion.saldo_conciliado)}</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};