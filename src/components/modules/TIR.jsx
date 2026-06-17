import { useState } from 'react'
import { vpn, tir, roi, fmt, pct } from '../../utils/financiero'
import MetricCard from '../MetricCard'

function TIR() {
  const [form, setForm] = useState({
    inversion: -20000000,
    wacc: 10,
    flujos: '4000000, 6000000, 8000000, 8000000, 7000000',
  })
  const [resultado, setResultado] = useState(null)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const calcular = () => {
    const inv    = +form.inversion
    const wacc   = +form.wacc / 100
    const flujos = form.flujos.split(',').map(v => +v.trim())
    const flows  = [inv, ...flujos]

    const tirVal = tir(flows)
    const vanVal = vpn(wacc, flows)
    const roiVal = roi(inv, flujos.reduce((a, b) => a + b, 0))
    const viable = vanVal > 0 && tirVal > wacc

    setResultado({ tirVal, vanVal, roiVal, viable, flows, wacc })
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Inversión inicial (negativa)</label>
          <input name="inversion" type="number" value={form.inversion} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tasa de descuento / WACC (%)</label>
          <input name="wacc" type="number" value={form.wacc} step="0.1" onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1 col-span-2">
          <label className="text-sm text-gray-400">Flujos de caja por período (separados por coma)</label>
          <input name="flujos" type="text" value={form.flujos} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>
      </div>

      <button onClick={calcular}
        className="mt-5 w-full py-2.5 rounded-lg border border-gray-600 text-sm font-medium hover:bg-gray-800 transition-colors">
        Calcular TIR y VPN →
      </button>

      {resultado && (
        <div className="mt-5 flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            <MetricCard label="VPN / VAN"  value={fmt(resultado.vanVal)} type={resultado.vanVal >= 0 ? 'positive' : 'negative'} />
            <MetricCard label="TIR"        value={pct(resultado.tirVal * 100)} type={resultado.tirVal >= resultado.wacc ? 'positive' : 'negative'} />
            <MetricCard label="ROI"        value={resultado.roiVal.toFixed(2) + '%'} type={resultado.roiVal >= 0 ? 'positive' : 'negative'} />
          </div>

          <div className={`border-l-2 rounded-r-lg px-4 py-3 text-sm bg-gray-800
            ${resultado.viable ? 'border-emerald-500 text-emerald-300' : 'border-red-500 text-red-300'}`}>
            {resultado.viable
              ? `✓ Proyecto viable — TIR (${pct(resultado.tirVal * 100)}) > WACC (${pct(resultado.wacc * 100)}) y VPN positivo.`
              : `✗ Proyecto no viable — TIR (${pct(resultado.tirVal * 100)}) < WACC (${pct(resultado.wacc * 100)}) o VPN negativo.`
            }
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Flujos descontados</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-700">
                    <th className="text-left py-2 pr-4">Período</th>
                    <th className="text-right py-2 pr-4">Flujo de caja</th>
                    <th className="text-right py-2 pr-4">Flujo descontado</th>
                    <th className="text-right py-2">VPN acumulado</th>
                  </tr>
                </thead>
                <tbody>
                  {resultado.flows.map((cf, t) => {
                    const disc = cf / Math.pow(1 + resultado.wacc, t)
                    return (
                      <tr key={t} className="border-b border-gray-800">
                        <td className="py-1.5 pr-4 text-gray-400">{t}</td>
                        <td className={`py-1.5 pr-4 text-right ${cf < 0 ? 'text-red-400' : 'text-emerald-400'}`}>{fmt(cf)}</td>
                        <td className="py-1.5 pr-4 text-right">{fmt(disc)}</td>
                        <td className="py-1.5 text-right" id={`acum-${t}`}>{fmt(resultado.flows.slice(0, t + 1).reduce((a, c, i) => a + c / Math.pow(1 + resultado.wacc, i), 0))}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TIR