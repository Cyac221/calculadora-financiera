// Interés simple
export function interesSimple(capital, tasa, tiempo) {
  const interes = capital * tasa * tiempo
  return { interes, monto: capital + interes }
}

// Interés compuesto
export function interesCompuesto(capital, tasa, tiempo) {
  const monto = capital * Math.pow(1 + tasa, tiempo)
  return { interes: monto - capital, monto }
}

// Valor futuro
export function valorFuturo(vp, tasa, periodos, capitalizacion) {
  const rm = tasa / capitalizacion
  const nm = periodos * capitalizacion
  return vp * Math.pow(1 + rm, nm)
}

// Valor presente
export function valorPresente(vf, tasa, periodos, capitalizacion) {
  const rm = tasa / capitalizacion
  const nm = periodos * capitalizacion
  return vf / Math.pow(1 + rm, nm)
}

// Cuota de un préstamo (sistema francés)
export function cuotaPrestamo(pv, tasa, n) {
  return pv * tasa / (1 - Math.pow(1 + tasa, -n))
}

// VP de una anualidad
export function vpAnualidad(pmt, tasa, n) {
  return pmt * (1 - Math.pow(1 + tasa, -n)) / tasa
}

// Número de períodos
export function numeroPeriodos(pmt, tasa, pv) {
  return Math.log(pmt / (pmt - tasa * pv)) / Math.log(1 + tasa)
}

// VPN / VAN
export function vpn(tasa, flujos) {
  return flujos.reduce((acc, cf, t) => acc + cf / Math.pow(1 + tasa, t), 0)
}

// TIR (bisección numérica)
export function tir(flujos) {
  let lo = -0.999, hi = 10, mid
  for (let k = 0; k < 200; k++) {
    mid = (lo + hi) / 2
    vpn(mid, flujos) > 0 ? lo = mid : hi = mid
  }
  return mid
}

// ROI
export function roi(inversion, retornoTotal) {
  return (retornoTotal + inversion) / Math.abs(inversion) * 100
}

// Tabla de amortización francesa
export function tablaFrances(monto, tasa, n) {
  const cuota = cuotaPrestamo(monto, tasa, n)
  let saldo = monto
  const filas = []
  for (let k = 1; k <= n; k++) {
    const interes = saldo * tasa
    const capital = cuota - interes
    saldo -= capital
    filas.push({ cuota, capital, interes, saldo: Math.max(0, saldo) })
  }
  return { cuota, filas }
}

// Tabla de amortización alemana
export function tablaAleman(monto, tasa, n) {
  const capitalFijo = monto / n
  let saldo = monto
  const filas = []
  for (let k = 1; k <= n; k++) {
    const interes = saldo * tasa
    const cuota = capitalFijo + interes
    saldo -= capitalFijo
    filas.push({ cuota, capital: capitalFijo, interes, saldo: Math.max(0, saldo) })
  }
  return filas
}

// Formateador COP
export function fmt(n) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(n)
}

export function pct(n) {
  return n.toFixed(2) + '%'
}

// Meses pagando solo el mínimo
export function pagoMinimo(saldo, tasaMensual, porcentajeMinimo) {
  let s = saldo
  let totalPagado = 0
  let totalIntereses = 0
  let meses = 0
  const filas = []

  while (s > 0.01 && meses < 1200) {
    const interes = s * tasaMensual
    const cuota = Math.max(s * porcentajeMinimo, 10000)
    const capital = Math.min(cuota - interes, s)
    s -= capital
    totalPagado += cuota
    totalIntereses += interes
    meses++
    if (filas.length < 24) filas.push({ mes: meses, cuota, capital, interes, saldo: Math.max(0, s) })
  }
  return { meses, totalPagado, totalIntereses, filas }
}

// Meses con pago fijo
export function pagoFijo(saldo, tasaMensual, cuotaFija) {
  let s = saldo
  let totalPagado = 0
  let totalIntereses = 0
  let meses = 0
  const filas = []

  while (s > 0.01 && meses < 1200) {
    const interes = s * tasaMensual
    const cuota = Math.min(cuotaFija, s + interes)
    const capital = cuota - interes
    s -= capital
    totalPagado += cuota
    totalIntereses += interes
    meses++
    if (filas.length < 24) filas.push({ mes: meses, cuota, capital, interes, saldo: Math.max(0, s) })
  }
  return { meses, totalPagado, totalIntereses, filas }
}