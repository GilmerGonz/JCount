import { useMemo } from 'react';
import { useApp } from '../hooks/useApp';
import { Card, CardHeader } from '../components/Card';
import { Download, FileText } from 'lucide-react';
import { Button } from '../components/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const formatCurrency = (value: number) => 
  new Intl.NumberFormat('es-DO', { style: 'currency', currency: 'DOP', maximumFractionDigits: 0 }).format(value);

const colores = { ingresos: '#22C55E', gastos: '#EF4444', principal: '#613787', recibido: '#3B82F6' };

export const ReportesPage = () => {
  const { getTotalesMensuales, getSaldoActual, transacciones, todasTransacciones } = useApp();
  const totales = getTotalesMensuales();
  const saldoPrincipal = getSaldoActual('Principal');
  const gastoPromedio = 3200;
  const mesesReserva = Math.floor(saldoPrincipal / gastoPromedio);

  const dataIngresosGastos = useMemo(() => {
    // Agrupar todas transacciones por mes-año
    const porMes: Record<string, { ingresos: number, gastos: number }> = {};
    const mesesNombres = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    todasTransacciones.forEach(t => {
      const date = new Date(t.fecha);
      const k = `${mesesNombres[date.getMonth()]} ${date.getFullYear().toString().slice(-2)}`;
      if (!porMes[k]) porMes[k] = { ingresos: 0, gastos: 0 };
      porMes[k].ingresos += t.entrada;
      porMes[k].gastos += t.salida;
    });
    return Object.entries(porMes).map(([name, val]) => ({ name, ingresos: val.ingresos, gastos: val.gastos }));
  }, [todasTransacciones]);

  const dataHistorico = useMemo(() => {
    let saldoTemp = 0; // Podría buscar saldo inicial real, usamos 0 estimado histórico o simplemente acumulamos
    return dataIngresosGastos.map(d => {
      saldoTemp += d.ingresos - d.gastos;
      return { mes: d.name, saldo: saldoTemp };
    });
  }, [dataIngresosGastos]);

  const dataCategoria = useMemo(() => {
    const categories: Record<string, number> = {};
    transacciones.forEach(t => {
      if (t.salida > 0 && t.categoria !== 'Transferencia') {
        categories[t.categoria] = (categories[t.categoria] || 0) + t.salida;
      }
    });
    const colors = ['#EF4444', '#3B82F6', '#F59E0B', '#10B981', '#6B7280', '#6366f1', '#ec4899'];
    return Object.entries(categories).map(([name, value], i) => ({
      name,
      value,
      color: colors[i % colors.length]
    })).sort((a,b) => b.value - a.value);
  }, [transacciones]);

  const mayorIngreso = dataIngresosGastos.length > 0 ? Math.max(...dataIngresosGastos.map(d => d.ingresos)) : 0;
  const mayorGasto = dataIngresosGastos.length > 0 ? Math.max(...dataIngresosGastos.map(d => d.gastos)) : 0;
  const mesMayorIngreso = dataIngresosGastos.find(d => d.ingresos === mayorIngreso)?.name || '-';
  const mesMayorGasto = dataIngresosGastos.find(d => d.gastos === mayorGasto)?.name || '-';

  const generarPDF = async () => {
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF();
      doc.setFontSize(22);
      doc.text("Reporte JCount", 20, 20);
      doc.setFontSize(12);
      doc.text(`Ingresos: ${totales.ingresos}`, 20, 30);
      doc.text(`Gastos: ${totales.gastos}`, 20, 40);
      doc.text(`Saldo: ${saldoPrincipal}`, 20, 50);
      doc.save("Reporte_Mensual.pdf");
      alert('S-26-S exportado exitosamente.');
    } catch(err) {
      alert('Error generando PDF.');
    }
  };

  const descargarCSV = () => {
    if (todasTransacciones.length === 0) {
      alert('No hay datos para exportar.');
      return;
    }
    const header = ['ID,Fecha,Descripcion,Categoria,Cuenta,Entrada,Salida'];
    const rows = todasTransacciones.map(t => 
      `${t.id},${t.fecha},"${t.descripcion}",${t.categoria},${t.ct},${t.entrada},${t.salida}`
    );
    const csvContent = header.concat(rows).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "transacciones.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Reportes & Analíticas</h2>
          <p className="text-gray-500">Visualización de datos y generación de documentos</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={generarPDF}><FileText className="w-4 h-4 mr-2" />S-26-S</Button>
          <Button onClick={descargarCSV}><Download className="w-4 h-4 mr-2" />Descargar Pack (CSV)</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <p className="text-sm text-gray-500">Mes Mayor Ingreso</p>
          <p className="text-2xl font-bold text-green-600">{mesMayorIngreso}</p>
          <p className="text-sm text-gray-500">{formatCurrency(mayorIngreso)}</p>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-gray-500">Mes Mayor Gasto</p>
          <p className="text-2xl font-bold text-red-500">{mesMayorGasto}</p>
          <p className="text-sm text-gray-500">{formatCurrency(mayorGasto)}</p>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-gray-500">Tendencia</p>
          <p className="text-2xl font-bold text-primary">+12%</p>
          <p className="text-sm text-gray-500">vs período anterior</p>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-gray-500">Reservas</p>
          <p className="text-2xl font-bold text-primary">{mesesReserva}</p>
          <p className="text-sm text-gray-500">meses de operación</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Tendencia Histórica de Saldos" subtitle="Evolución del saldo final mes a mes" />
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataHistorico}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="mes" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(value) => value ? formatCurrency(value as number) : ''} />
                <Line type="monotone" dataKey="saldo" stroke="#613787" strokeWidth={3} dot={{ fill: '#613787', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Ingresos vs Gastos" subtitle="Comparativa mensual" />
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataIngresosGastos}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(value) => value ? formatCurrency(value as number) : ''} />
                <Bar dataKey="ingresos" fill={colores.ingresos} name="Ingresos" radius={[4, 4, 0, 0]} />
                <Bar dataKey="gastos" fill={colores.gastos} name="Gastos" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Distribución por Categoría" subtitle="Gastos del período actual" />
          <div className="h-64 mt-4 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dataCategoria} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}>
                  {dataCategoria.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => value ? formatCurrency(value as number) : ''} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Proyección de Reservas" subtitle="Meses de operación restantes" />
          <div className="h-64 mt-4 flex items-center justify-center">
            <div className="text-center">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#E5E7EB" strokeWidth="10" />
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#613787" strokeWidth="10" strokeDasharray={`${(mesesReserva / 12) * 283} 283`} strokeLinecap="round" transform="rotate(-90 50 50)" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary">{mesesReserva}</span>
                </div>
              </div>
              <p className="mt-4 text-gray-500">meses de reservas restantes</p>
              <p className="text-sm text-gray-400">basado en gasto promedio de {formatCurrency(gastoPromedio)}/mes</p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Resumen del Período Actual" subtitle={`${totales.ingresos > 0 ? 'Datos cargados' : 'Sin datos'}`} />
        <div className="grid grid-cols-3 gap-6 mt-4 text-center">
          <div>
            <p className="text-sm text-gray-500">Ingresos</p>
            <p className="text-3xl font-bold text-green-600">{formatCurrency(totales.ingresos)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Gastos</p>
            <p className="text-3xl font-bold text-red-500">{formatCurrency(totales.gastos)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Balance</p>
            <p className={`text-3xl font-bold ${totales.ingresos - totales.gastos >= 0 ? 'text-primary' : 'text-red-500'}`}>
              {formatCurrency(totales.ingresos - totales.gastos)}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};