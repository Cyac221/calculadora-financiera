import { useState } from 'react'
import { interesSimple, interesCompuesto, fmt, pct } from '../../utils/financiero'
import MetricCard from '../MetricCard'

function Interes() {
  const [form, setForm] = useState({
    capital: 10000000,
    tasa: 12,
    tiempo: 3,
    tipo: 'compuesto',
  })
  const [resultado, setResultado] = useState(null)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const calcular = () => {
    const capital = +form.capital
    const tasa    = +form.tasa / 100
    const tiempo  = +form.tiempo

    const res = form.tipo === 'simple'
      ? interesSimple(capital, tasa, tiempo)
      : interesCompuesto(capital, tasa, tiempo)

    setResultado({
      ...res,
      formula: form.tipo === 'simple'
        ? `I = C × r × t = ${fmt(capital)} × ${pct(tasa * 100)} × ${tiempo}`
        : `M = C × (1 + r)^t = ${fmt(capital)} × (1 + ${pct(tasa * 100)})^${tiempo}`,
    })
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Capital inicial</label>
          <input name="capital" type="number" value={form.capital} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tasa anual (%)</label>
          <input name="tasa" type="number" value={form.tasa} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tiempo (años)</label>
          <input name="tiempo" type="number" value={form.tiempo} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tipo</label>
          <select name="tipo" value={form.tipo} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white">
            <option value="simple">Simple</option>
            <option value="compuesto">Compuesto</option>
          </select>
        </div>
      </div>

      <button onClick={calcular}
        className="mt-5 w-full py-2.5 rounded-lg border border-gray-600 text-sm font-medium hover:bg-gray-800 transition-colors">
        Calcular →
      </button>

      {resultado && (
        <div className="mt-5">
          <div className="grid grid-cols-3 gap-3">
            <MetricCard label="Capital inicial"   value={fmt(+form.capital)}       type="neutral" />
            <MetricCard label="Interés generado"  value={fmt(resultado.interes)}   type="positive" />
            <MetricCard label="Monto final"        value={fmt(resultado.monto)}     type="positive" />
          </div>
          <div className="mt-4 bg-gray-800 border-l-2 border-blue-500 rounded-r-lg px-4 py-3 text-sm text-gray-400">
            {resultado.formula} = <span className="text-white font-medium">{fmt(resultado.monto)}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Interes