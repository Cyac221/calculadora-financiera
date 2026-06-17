# Calculadora Financiera

Herramienta web para análisis de inversiones y proyectos financieros. Construida con React + Vite + Tailwind CSS, desplegada en Vercel.

## Módulos

| Módulo | Descripción |
|--------|-------------|
| **Interés** | Calcula interés simple y compuesto dado capital, tasa y tiempo |
| **VP / VF** | Convierte valor presente a futuro y viceversa con diferentes capitalizaciones |
| **Anualidades** | Calcula cuotas de préstamos, VP de rentas y número de períodos |
| **TIR / ROI** | Evalúa viabilidad de proyectos con TIR, VPN y ROI |
| **Amortización** | Genera tabla completa de créditos en sistema francés y alemán |
| **Tarjeta de crédito** | Compara pago mínimo vs cuota fija y proyecta el costo real de la deuda |
| **Tasas EA / MV** | Convierte entre tasas equivalentes: EA, MV, TV, SV y calcula rendimientos |

## Stack

- **React 18** — componentes y estado con hooks
- **Vite** — build tool y servidor de desarrollo
- **Tailwind CSS** — estilos utilitarios
- **Vercel** — deploy automático desde GitHub

## Estructura
src/

├── components/

│   ├── TabNav.jsx          # Navegación entre módulos

│   ├── MetricCard.jsx      # Tarjeta de resultado reutilizable

│   └── modules/

│       ├── Interes.jsx

│       ├── VpVf.jsx

│       ├── Anualidades.jsx

│       ├── TIR.jsx

│       ├── Amortizacion.jsx

│       ├── TarjetaCredito.jsx

│       └── Tasas.jsx

└── utils/

└── financiero.js       # Lógica matemática pura

## Instalación local

```bash
git clone https://github.com/Cyac221/calculadora-financiera.git
cd calculadora-financiera
npm install
npm run dev
```

## Deploy

El proyecto se despliega automáticamente en Vercel con cada `git push` a la rama `main`.

## Fórmulas implementadas

- Interés simple: `I = C × r × t`
- Interés compuesto: `M = C × (1 + r)^t`
- Valor futuro: `VF = VP × (1 + r/m)^(n×m)`
- Valor presente: `VP = VF / (1 + r/m)^(n×m)`
- Cuota préstamo: `PMT = PV × i / [1 - (1+i)^-n]`
- Conversión EA → MV: `MV = (1 + EA)^(1/12) - 1`
- Conversión MV → EA: `EA = (1 + MV)^12 - 1`

## Autor

Carlos José Yepes Aristizábal 