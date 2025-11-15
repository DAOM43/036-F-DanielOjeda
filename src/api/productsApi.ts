import type { Product } from '../types/product'

// ENDPOINTS de la API de cocteles
const FILTER_URL =
  'https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail'
const LOOKUP_URL =
  'https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i='

// TIPOS según lo que devuelve la API

// Respuesta de filter.php
type FilterDrink = {
  idDrink: string
  strDrink: string
  strDrinkThumb: string
}

type FilterResponse = {
  drinks: FilterDrink[] | null
}

// Respuesta de lookup.php
type LookupDrink = {
  idDrink: string
  strDrink: string
  strDrinkThumb: string
  strCategory: string | null
  strInstructions: string | null
  strGlass: string | null
}

type LookupResponse = {
  drinks: LookupDrink[] | null
}

// Lista de cocteles (para las tarjetas)
export async function getProducts(): Promise<Product[]> {
  const res = await fetch(FILTER_URL)
  if (!res.ok) {
    throw new Error('Error al obtener los cocteles')
  }

  const data = (await res.json()) as FilterResponse

  if (!data.drinks) {
    return []
  }

  const products: Product[] = data.drinks.map((drink) => ({
    id: drink.idDrink,
    name: drink.strDrink,
    thumbnail: drink.strDrinkThumb,
  }))

  return products
}

// Detalle de un cóctel por ID (para el modal)
export async function getProductById(id: string): Promise<Product> {
  const res = await fetch(`${LOOKUP_URL}${id}`)
  if (!res.ok) {
    throw new Error('Error al obtener el detalle del coctel')
  }

  const data = (await res.json()) as LookupResponse

  if (!data.drinks || data.drinks.length === 0) {
    throw new Error('Cóctel no encontrado')
  }

  const drink = data.drinks[0]

  const product: Product = {
    id: drink.idDrink,
    name: drink.strDrink,
    thumbnail: drink.strDrinkThumb,
    category: drink.strCategory ?? undefined,
    instructions: drink.strInstructions ?? undefined,
    glass: drink.strGlass ?? undefined,
  }

  return product
}