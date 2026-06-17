import { useState } from 'react'
import { tablaFrances, tablaAleman, fmt, pct } from '../../utils/financiero'
import MetricCard from '../MetricCard'

function Amortizacion() {
  const [form, setForm] = useState({
    monto: 30000000,
    tasa: 1.5,
    n: 24,
    sistema: 'frances',
  })
  const [resultado, setResultado] = useState(null)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const calcular = () => {
    const monto  = +form.monto
    const tasa   = +form.tasa / 100
    const n      = +form.n

    if (form.sistema === 'frances') {
      const { cuota, filas } = tablaFrances(monto, tasa, n)
      const totalInt = filas.reduce((a, f) => a + f.interes, 0)
      setResultado({ cuota, filas, totalInt, monto, sistema: 'frances' })
    } else {
      const filas    = tablaAleman(monto, tasa, n)
      const totalInt = filas.reduce((a, f) => a + f.interes, 0)
      setResultado({ cuota: filas[0].cuota, filas, totalInt, monto, sistema: 'aleman' })
    }
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Monto del crédito</label>
          <input name="monto" type="number" value={form.monto} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tasa mensual (%)</label>
          <input name="tasa" type="number" value={form.tasa} step="0.01" onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Número de cuotas (meses)</label>
          <input name="n" type="number" value={form.n} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Sistema</label>
          <select name="sistema" value={form.sistema} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white">
            <option value="frances">Francés (cuota fija)</option>
            <option value="aleman">Alemán (capital fijo)</option>
          </select>
        </div>
      </div>

      <button onClick={calcular}
        className="mt-5 w-full py-2.5 rounded-lg border border-gray-600 text-sm font-medium hover:bg-gray-800 transition-colors">
        Generar tabla →
      </button>

      {resultado && (
        <div className="mt-5 flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            <MetricCard label={resultado.sistema === 'frances' ? 'Cuota fija' : 'Primera cuota'} value={fmt(resultado.cuota)} type="neutral" />
            <MetricCard label="Total intereses" value={fmt(resultado.totalInt)} type="negative" />
            <MetricCard label="Total pagado" value={fmt(resultado.monto + resultado.totalInt)} type="neutral" />
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">
              Tabla de amortización — sistema {resultado.sistema === 'frances' ? 'francés' : 'alemán'}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-700">
                    <th className="text-left py-2 pr-4">#</th>
                    <th className="text-right py-2 pr-4">Cuota</th>
                    <th className="text-right py-2 pr-4">Capital</th>
                    <th className="text-right py-2 pr-4">Interés</th>
                    <th className="text-right py-2">Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {resultado.filas.map((f, i) => (
                    <tr key={i} className="border-b border-gray-800">
                      <td className="py-1.5 pr-4 text-gray-400">{i + 1}</td>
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

export default Amortizacion