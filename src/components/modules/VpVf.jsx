import { useState } from 'react'
import { valorFuturo, valorPresente, fmt, pct } from '../../utils/financiero'
import MetricCard from '../MetricCard'

function VpVf() {
  const [form, setForm] = useState({
    modo: 'vf',
    tasa: 10,
    periodos: 5,
    capitalizacion: 1,
    vp: 5000000,
    vf: 8000000,
  })
  const [resultado, setResultado] = useState(null)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const calcular = () => {
    const tasa  = +form.tasa / 100
    const n     = +form.periodos
    const m     = +form.capitalizacion

    if (form.modo === 'vf') {
      const vp  = +form.vp
      const res = valorFuturo(vp, tasa, n, m)
      setResultado({
        cards: [
          { label: 'Valor presente (VP)', value: fmt(vp),  type: 'neutral' },
          { label: 'Valor futuro (VF)',   value: fmt(res), type: 'positive' },
        ],
        formula: `VF = VP × (1 + r/m)^(n×m) = ${fmt(vp)} × (1 + ${pct(tasa/m*100)})^${n*m} = ${fmt(res)}`,
      })
    } else {
      const vf  = +form.vf
      const res = valorPresente(vf, tasa, n, m)
      setResultado({
        cards: [
          { label: 'Valor futuro (VF)',   value: fmt(vf),  type: 'neutral' },
          { label: 'Valor presente (VP)', value: fmt(res), type: 'positive' },
        ],
        formula: `VP = VF / (1 + r/m)^(n×m) = ${fmt(vf)} / (1 + ${pct(tasa/m*100)})^${n*m} = ${fmt(res)}`,
      })
    }
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">¿Qué calcular?</label>
          <select name="modo" value={form.modo} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white">
            <option value="vf">Valor futuro dado VP</option>
            <option value="vp">Valor presente dado VF</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tasa anual (%)</label>
          <input name="tasa" type="number" value={form.tasa} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        {form.modo === 'vf'
          ? <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-400">Valor presente (VP)</label>
              <input name="vp" type="number" value={form.vp} onChange={handle}
                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
            </div>
          : <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-400">Valor futuro (VF)</label>
              <input name="vf" type="number" value={form.vf} onChange={handle}
                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
            </div>
        }

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Períodos (años)</label>
          <input name="periodos" type="number" value={form.periodos} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1 col-span-2">
          <label className="text-sm text-gray-400">Capitalización</label>
          <select name="capitalizacion" value={form.capitalizacion} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white">
            <option value="1">Anual</option>
            <option value="2">Semestral</option>
            <option value="4">Trimestral</option>
            <option value="12">Mensual</option>
          </select>
        </div>
      </div>

      <button onClick={calcular}
        className="mt-5 w-full py-2.5 rounded-lg border border-gray-600 text-sm font-medium hover:bg-gray-800 transition-colors">
        Calcular →
      </button>

      {resultado && (
        <div className="mt-5">
          <div className="grid grid-cols-2 gap-3">
            {resultado.cards.map((c, i) => (
              <MetricCard key={i} label={c.label} value={c.value} type={c.type} />
            ))}
          </div>
          <div className="mt-4 bg-gray-800 border-l-2 border-blue-500 rounded-r-lg px-4 py-3 text-sm text-gray-400">
            {resultado.formula}
          </div>
        </div>
      )}
    </div>
  )
}

export default VpVf