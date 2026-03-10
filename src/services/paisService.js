import paises from "../data/paises.json"

export const obtenerPaises = () => {
  return paises
}

export const obtenerPaisPorNombre = (nombre) => {
  return paises.find(
    pais => pais.nombre.toLowerCase() === nombre.toLowerCase()
  )
}

export const buscarPais = (texto) => {
  return paises.filter(pais =>
    pais.nombre.toLowerCase().includes(texto.toLowerCase())
  )
}

export const filtrarPorRegion = (region) => {
  return paises.filter(pais =>
    pais.region === region
  )
}