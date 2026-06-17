import { useState } from 'react'
import { pagoMinimo, pagoFijo, fmt, pct } from '../../utils/financiero'
import MetricCard from '../MetricCard'

function TarjetaCredito() {
  const [form, setForm] = useState({
    saldo: 5000000,
    tasa: 2.5,
    porcentajeMinimo: 5,
    cuotaFija: 400000,
  })
  const [resultado, setResultado] = useState(null)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const calcular = () => {
    const saldo    = +form.saldo
    const tasa     = +form.tasa / 100
    const minPct   = +form.porcentajeMinimo / 100
    const cuota    = +form.cuotaFija

    const minimo = pagoMinimo(saldo, tasa, minPct)
    const fijo   = pagoFijo(saldo, tasa, cuota)

    setResultado({ minimo, fijo, saldo })
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Saldo de la tarjeta</label>
          <input name="saldo" type="number" value={form.saldo} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tasa de interés mensual (%)</label>
          <input name="tasa" type="number" value={form.tasa} step="0.1" onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Pago mínimo (% del saldo)</label>
          <input name="porcentajeMinimo" type="number" value={form.porcentajeMinimo} step="0.5" onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tu pago fijo mensual</label>
          <input name="cuotaFija" type="number" value={form.cuotaFija} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>
      </div>

      <button onClick={calcular}
        className="mt-5 w-full py-2.5 rounded-lg border border-gray-600 text-sm font-medium hover:bg-gray-800 transition-colors">
        Comparar →
      </button>

      {resultado && (
        <div className="mt-6 flex flex-col gap-6">

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Pagando solo el mínimo</p>
            <div className="grid grid-cols-3 gap-3">
              <MetricCard label="Meses" value={resultado.minimo.meses + ' meses'} type="negative" />
              <MetricCard label="Total intereses" value={fmt(resultado.minimo.totalIntereses)} type="negative" />
              <MetricCard label="Total pagado" value={fmt(resultado.minimo.totalPagado)} type="negative" />
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Pagando cuota fija de {fmt(+form.cuotaFija)}</p>
            <div className="grid grid-cols-3 gap-3">
              <MetricCard label="Meses" value={resultado.fijo.meses + ' meses'} type="positive" />
              <MetricCard label="Total intereses" value={fmt(resultado.fijo.totalIntereses)} type="positive" />
              <MetricCard label="Total pagado" value={fmt(resultado.fijo.totalPagado)} type="positive" />
            </div>
          </div>

          <div className="bg-gray-800 border-l-2 border-yellow-500 rounded-r-lg px-4 py-3 text-sm text-gray-300">
            Pagando la cuota fija terminas{' '}
            <span className="text-white font-medium">
              {resultado.minimo.meses - resultado.fijo.meses} meses antes
            </span>{' '}
            y ahorras{' '}
            <span className="text-emerald-400 font-medium">
              {fmt(resultado.minimo.totalPagado - resultado.fijo.totalPagado)}
            </span>{' '}
            en intereses.
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Primeros 24 meses — pago fijo</p>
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
                  {resultado.fijo.filas.map((f, i) => (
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

export default TarjetaCredito