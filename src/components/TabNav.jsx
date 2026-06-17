const tabs = [
  {
    id: 'interes',
    label: 'Interés',
    descripcion: 'Calcula cuánto crece tu dinero con interés simple o compuesto dado una tasa y un período de tiempo.',
  },
  {
    id: 'vpvf',
    label: 'VP / VF',
    descripcion: 'Convierte un valor de hoy a su equivalente en el futuro, o trae un valor futuro al presente usando una tasa de descuento.',
  },
  {
    id: 'anualidades',
    label: 'Anualidades',
    descripcion: 'Analiza pagos periódicos iguales: calcula el valor presente de una renta, la cuota de un préstamo o cuánto tiempo necesitas para pagarlo.',
  },
  {
    id: 'tir',
    label: 'TIR / ROI',
    descripcion: 'Evalúa si un proyecto de inversión es rentable. Calcula la Tasa Interna de Retorno, el Valor Presente Neto y el ROI a partir de los flujos de caja.',
  },
  {
    id: 'amort',
    label: 'Amortización',
    descripcion: 'Genera la tabla completa de un crédito mes a mes, mostrando cuánto va a capital y cuánto a intereses en cada cuota.',
  },
  {
    id: 'tarjeta',
    label: 'Tarjeta de crédito',
    descripcion: 'Compara qué pasa si pagas solo el mínimo vs una cuota fija: cuánto tiempo tardas en salir de la deuda y cuánto dinero ahorras en intereses.',
  },
  {
  id: 'tasas',
  label: 'Tasas EA / MV',
  descripcion: 'Convierte entre tasas equivalentes: Efectivo Anual (EA), Mes Vencido (MV), Trimestre Vencido (TV) y Semestre Vencido (SV). Calcula el rendimiento real de tu inversión.',
},
{
  id: 'cuotas',
  label: 'Simulador de cuotas',
  descripcion: 'Calcula el costo real de una compra a cuotas. Ingresa el precio, la tasa EA del banco y el número de cuotas para ver exactamente cuánto pagas en total.',
},
]

function TabNav({ active, onChange }) {
  const tabActivo = tabs.find(t => t.id === active)

  return (
    <div className="mb-6">
      <div className="flex flex-wrap gap-2 border-b border-gray-700 pb-3 mb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`px-4 py-1.5 rounded-lg text-sm transition-colors
              ${active === tab.id
                ? 'bg-blue-600 text-white font-medium'
                : 'text-gray-400 border border-gray-700 hover:bg-gray-800'
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabActivo && (
        <p className="text-sm text-gray-400 leading-relaxed border-l-2 border-blue-600 pl-3">
          {tabActivo.descripcion}
        </p>
      )}
    </div>
  )
}

export default TabNav