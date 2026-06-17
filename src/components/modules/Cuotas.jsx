import { useState } from 'react'
import { fmt, pct } from '../../utils/financiero'
import MetricCard from '../MetricCard'

function Cuotas() {
  const [form, setForm] = useState({
    precio: 1000000,
    tasaEA: 24,
    cuotas: 12,
    cuotaInicial: 0,
  })
  const [resultado, setResultado] = useState(null)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const calcular = () => {
    const precio        = +form.precio
    const ea            = +form.tasaEA / 100
    const n             = +form.cuotas
    const cuotaInicial  = +form.cuotaInicial

    const saldo = precio - cuotaInicial
    const mv    = Math.pow(1 + ea, 1 / 12) - 1
    const cuota = saldo * mv / (1 - Math.pow(1 + mv, -n))

    const totalPagado    = cuota * n + cuotaInicial
    const totalIntereses = totalPagado - precio
    const sobrecosto     = (totalIntereses / precio) * 100

    // tabla mes a mes
    let s = saldo
    const filas = []
    for (let k = 1; k <= n; k++) {
      const interes  = s * mv
      const capital  = cuota - interes
      s -= capital
      filas.push({ mes: k, cuota, capital, interes, saldo: Math.max(0, s) })
    }

    setResultado({ cuota, totalPagado, totalIntereses, sobrecosto, mv, ea, n, precio, cuotaInicial, filas })
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Precio del producto</label>
          <input name="precio" type="number" value={form.precio} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tasa EA del banco (%)</label>
          <input name="tasaEA" type="number" value={form.tasaEA} step="0.1" onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Número de cuotas</label>
          <select name="cuotas" value={form.cuotas} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white">
            {[1,2,3,4,6,8,10,12,18,24,36,48,60].map(n => (
              <option key={n} value={n}>{n} cuotas</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Cuota inicial (opcional)</label>
          <input name="cuotaInicial" type="number" value={form.cuotaInicial} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>
      </div>

      <button onClick={calcular}
        className="mt-5 w-full py-2.5 rounded-lg border border-gray-600 text-sm font-medium hover:bg-gray-800 transition-colors">
        Calcular →
      </button>

      {resultado && (
        <div className="mt-5 flex flex-col gap-5">

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-900 bg-opacity-30 border border-blue-700 rounded-xl p-4">
              <p className="text-xs text-blue-400 mb-1">Cuota mensual</p>
              <p className="text-2xl font-semibold text-blue-300">{fmt(resultado.cuota)}</p>
              <p className="text-xs text-blue-500 mt-1">por {resultado.n} meses</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-4">
              <p className="text-xs text-gray-400 mb-1">Tasa MV equivalente</p>
              <p className="text-2xl font-semibold text-white">{pct(resultado.mv * 100)}</p>
              <p className="text-xs text-gray-500 mt-1">mensual vencida</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <MetricCard label="Precio original"  value={fmt(resultado.precio)}          type="neutral" />
            <MetricCard label="Total intereses"  value={fmt(resultado.totalIntereses)}   type="negative" />
            <MetricCard label="Total pagado"     value={fmt(resultado.totalPagado)}      type="neutral" />
          </div>

          <div className={`border-l-2 rounded-r-lg px-4 py-3 text-sm bg-gray-800
            ${resultado.sobrecosto < 10 ? 'border-emerald-500' : resultado.sobrecosto < 20 ? 'border-yellow-500' : 'border-red-500'}`}>
            Pagas un{' '}
            <span className="text-white font-medium">{resultado.sobrecosto.toFixed(1)}% más</span>
            {' '}sobre el precio original en intereses.{' '}
            {resultado.sobrecosto < 10
              ? '✓ Costo bajo — razonable para esta compra.'
              : resultado.sobrecosto < 20
              ? '⚠ Costo moderado — evalúa si vale la pena.'
              : '✗ Costo alto — considera pagar de contado o en menos cuotas.'}
          </div>

          {resultado.cuotaInicial > 0 && (
            <div className="bg-gray-800 rounded-xl p-4 text-sm text-gray-400">
              Cuota inicial de <span className="text-white">{fmt(resultado.cuotaInicial)}</span> + {resultado.n} cuotas de <span className="text-white">{fmt(resultado.cuota)}</span> = <span className="text-white font-medium">{fmt(resultado.totalPagado)}</span> total
            </div>
          )}

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Detalle mes a mes</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-700">
                    <th className="text-left py-2 pr-4">Mes</th>
                    <th className="text-right py-2 pr-4">Cuota</th>
                    <th className="text-right py-2 pr-4">Capital</th>
                    <th className="text-right py-2 pr-4">Interés</th>
                    <th className="text-right py-2">Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {resultado.filas.map((f, i) => (
                    <tr key={i} className="border-b border-gray-800">
                      <td className="py-1.5 pr-4 text-gray-400">{f.mes}</td>
                      <td className="py-1.5 pr-4 text-right">{fmt(f.cuota)}</td>
                      <td className="py-1.5 pr-4 text-right text-emerald-400">{fmt(f.capital)}</td>
                      <td className="py-1.5 pr-4 text-right text-red-400">{fmt(f.interes)}</td>
                      <td className="py-1.5 text-right">{fmt(f.saldo)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}
    </div>
  )
}

export default Cuotas