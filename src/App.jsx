import { useState } from 'react'
import TabNav from './components/TabNav'
import Interes from './components/modules/Interes'
import VpVf from './components/modules/VpVf'
import Anualidades from './components/modules/Anualidades'
import TIR from './components/modules/TIR'
import Amortizacion from './components/modules/Amortizacion'
import TarjetaCredito from './components/modules/TarjetaCredito'
import Tasas from './components/modules/Tasas'
import Cuotas from './components/modules/Cuotas'

function App() {
  const [tab, setTab] = useState('interes')

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold mb-1">Calculadora Financiera</h1>
        <p className="text-gray-400 text-sm mb-6">Análisis de inversiones y proyectos</p>

        <TabNav active={tab} onChange={setTab} />

        {tab === 'interes'     && <Interes />}
        {tab === 'vpvf'        && <VpVf />}
        {tab === 'anualidades' && <Anualidades />}
        {tab === 'tir'         && <TIR />}
        {tab === 'amort'       && <Amortizacion />}
        {tab === 'tarjeta'     && <TarjetaCredito />}
        {tab === 'tasas' && <Tasas />}
        {tab === 'cuotas' && <Cuotas />}
      </div>
    </div>
  )
}

export default App