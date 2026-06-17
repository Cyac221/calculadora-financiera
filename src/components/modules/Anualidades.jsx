import { useState } from 'react'
import { vpAnualidad, cuotaPrestamo, numeroPeriodos, fmt, pct } from '../../utils/financiero'
import MetricCard from '../MetricCard'

function Anualidades() {
  const [form, setForm] = useState({
    modo: 'cuota',
    tasa: 1.5,
    n: 24,
    pmt: 500000,
    pv: 10000000,
  })
  const [resultado, setResultado] = useState(null)

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const calcular = () => {
    const i   = +form.tasa / 100
    const n   = +form.n
    const pmt = +form.pmt
    const pv  = +form.pv

    if (form.modo === 'cuota') {
      const cuota    = cuotaPrestamo(pv, i, n)
      const total    = cuota * n
      const intereses = total - pv
      setResultado({
        cards: [
          { label: 'Cuota mensual',    value: fmt(cuota),    type: 'positive' },
          { label: 'Total pagado',     value: fmt(total),    type: 'neutral'  },
          { label: 'Total intereses',  value: fmt(intereses), type: 'negative' },
        ],
        formula: `Cuota = PV × i / [1-(1+i)^-n] = ${fmt(pv)} × ${pct(i*100)} / [1-(1+${pct(i*100)})^-${n}] = ${fmt(cuota)}`,
      })
    } else if (form.modo === 'vp_anualidad') {
      const vp       = vpAnualidad(pmt, i, n)
      const total    = pmt * n
      const intereses = total - vp
      setResultado({
        cards: [
          { label: 'VP de la anualidad', value: fmt(vp),      type: 'positive' },
          { label: 'Total a recibir',    value: fmt(total),   type: 'neutral'  },
          { label: 'Total intereses',    value: fmt(intereses), type: 'negative' },
        ],
        formula: `VP = PMT × [1-(1+i)^-n] / i = ${fmt(pmt)} × [1-(1+${pct(i*100)})^-${n}] / ${pct(i*100)} = ${fmt(vp)}`,
      })
    } else {
      const periodos = numeroPeriodos(pmt, i, pv)
      const total    = pmt * Math.ceil(periodos)
      setResultado({
        cards: [
          { label: 'Períodos necesarios', value: Math.ceil(periodos) + ' meses', type: 'positive' },
          { label: 'Total a pagar',       value: fmt(total),                     type: 'neutral'  },
        ],
        formula: `n = ln(PMT / (PMT - i×PV)) / ln(1+i) = ${periodos.toFixed(2)} períodos`,
      })
    }
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1 col-span-2">
          <label className="text-sm text-gray-400">¿Qué calcular?</label>
          <select name="modo" value={form.modo} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white">
            <option value="cuota">Cuota mensual dado un préstamo</option>
            <option value="vp_anualidad">VP de una anualidad</option>
            <option value="periodos">Número de períodos dado una cuota</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Tasa por período (%)</label>
          <input name="tasa" type="number" value={form.tasa} step="0.01" onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm text-gray-400">Número de períodos</label>
          <input name="n" type="number" value={form.n} onChange={handle}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
        </div>

        {form.modo !== 'vp_anualidad' && (
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-400">Valor del préstamo (PV)</label>
            <input name="pv" type="number" value={form.pv} onChange={handle}
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
          </div>
        )}

        {form.modo !== 'cuota' && (
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-400">Pago por período (PMT)</label>
            <input name="pmt" type="number" value={form.pmt} onChange={handle}
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white" />
          </div>
        )}
      </div>

      <button onClick={calcular}
        className="mt-5 w-full py-2.5 rounded-lg border border-gray-600 text-sm font-medium hover:bg-gray-800 transition-colors">
        Calcular →
      </button>

      {resultado && (
        <div className="mt-5">
          <div className="grid grid-cols-3 gap-3">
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

export default Anualidades