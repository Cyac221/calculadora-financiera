import { useState } from 'react'
import { fmt, pct } from '../../utils/financiero'
import MetricCard from '../MetricCard'

function Tasas() {
  const [form, setForm] = useState({
    modo: 'ea_a_mv',
    tasa: 18,
    capital: 10000000,
    tiempo: 12,
  })
  const [resultado, setResultado] = useState(null)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const calcular = () => {
    const tasa    = +form.tasa / 100
    const capital = +form.capital
    const tiempo  = +form.tiempo

    let conversiones = {}

    if (form.modo === 'ea_a_mv') {
      const ea = tasa
      const mv = Math.pow(1 + ea, 1/12) - 1
      const tv = Math.pow(1 + ea, 1/4)  - 1
      const sv = Math.pow(1 + ea, 1/2)  - 1
      const da = ea / (1 + ea)

      conversiones = {
        origen: { label: 'EA (Efectivo Anual)',    value: pct(ea * 100) },
        mv:     { label: 'MV (Mes Vencido)',        value: pct(mv * 100) },
        tv:     { label: 'TV (Trimestre Vencido)',  value: pct(tv * 100) },
        sv:     { label: 'SV (Semestre Vencido)',   value: pct(sv * 100) },
        da:     { label: 'DA (Descuento Anual)',     value: pct(da * 100) },
        formula: `MV = (1 + EA)^(1/12) - 1 = (1 + ${pct(ea*100)})^(1/12) - 1 = ${pct(mv*100)}`,
        rendimiento: capital * Math.pow(1 + ea, tiempo / 12) - capital,
        tasaEfectiva: ea,
      }
    } else {
      const mv = tasa
      const ea = Math.pow(1 + mv, 12) - 1
      const tv = Math.pow(1 + mv, 3)  - 1
      const sv = Math.pow(1 + mv, 6)  - 1
      const da = ea / (1 + ea)

      conversiones = {
        origen: { label: 'MV (Mes Vencido)',       value: pct(mv * 100) },
        mv:     { label: 'EA (Efectivo Anual)',     value: pct(ea * 100) },
        tv:     { label: 'TV (Trimestre Vencido)', value: pct(tv * 100) },
        sv:     { label: 'SV (Semestre Vencido)',  value: pct(sv * 100) },
        da:     { label: 'DA (Descuento Anual)',    value: pct(da * 100) },
        formula: `EA = (1 + MV)^12 - 1 = (1 + ${pct(mv*100)})^12 - 1 = ${pct(ea*100)}`,
        rendimiento: capital * Math.pow(1 + ea, tiempo / 12) - capital,
        tasaEfectiva: ea,
      }
    }

    setResultado({ ...conversiones, capital, tiempo })
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">¿Qué tasa tienes?</label>
          <select name="modo" value={form.modo} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white">
            <option value="ea_a_mv">Tengo EA → convertir a MV y otras</option>
            <option value="mv_a_ea">Tengo MV → convertir a EA y otras</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">
            {form.modo === 'ea_a_mv' ? 'Tasa EA (%)' : 'Tasa MV (%)'}
          </label>
          <input name="tasa" type="number" value={form.tasa} step="0.01" onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Capital a invertir</label>
          <input name="capital" type="number" value={form.capital} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Plazo (meses)</label>
          <input name="tiempo" type="number" value={form.tiempo} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>
      </div>

      <button onClick={calcular}
        className="mt-5 w-full py-2.5 rounded-lg border border-gray-600 text-sm font-medium hover:bg-gray-800 transition-colors">
        Convertir →
      </button>

      {resultado && (
        <div className="mt-5 flex flex-col gap-5">

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Conversión de tasas</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-900 bg-opacity-30 border border-blue-700 rounded-xl p-4">
                <p className="text-xs text-blue-400 mb-1">{resultado.origen.label}</p>
                <p className="text-xl font-semibold text-blue-300">{resultado.origen.value}</p>
                <p className="text-xs text-blue-500 mt-1">Tasa de entrada</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">{resultado.mv.label}</p>
                <p className="text-xl font-semibold text-white">{resultado.mv.value}</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">{resultado.tv.label}</p>
                <p className="text-xl font-semibold text-white">{resultado.tv.value}</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">{resultado.sv.label}</p>
                <p className="text-xl font-semibold text-white">{resultado.sv.value}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Rendimiento proyectado</p>
            <div className="grid grid-cols-3 gap-3">
              <MetricCard label="Capital inicial"    value={fmt(resultado.capital)}       type="neutral" />
              <MetricCard label={`Intereses en ${resultado.tiempo} meses`} value={fmt(resultado.rendimiento)} type="positive" />
              <MetricCard label="Monto final"        value={fmt(resultado.capital + resultado.rendimiento)} type="positive" />
            </div>
          </div>

          <div className="bg-gray-800 border-l-2 border-blue-500 rounded-r-lg px-4 py-3 text-sm text-gray-400">
            {resultado.formula}
          </div>

        </div>
      )}
    </div>
  )
}

export default Tasas