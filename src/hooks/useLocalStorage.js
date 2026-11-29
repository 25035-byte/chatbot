import { useEffect, useState } from 'react'

const resolveInitial = (value) =>
  typeof value === 'function' ? value() : value

const readValue = (key, initialValue) => {
  try {
    const stored = window.localStorage.getItem(key)
    if (stored !== null) {
      return JSON.parse(stored)
    }
  } catch {
    return resolveInitial(initialValue)
  }

  return resolveInitial(initialValue)
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readValue(key, initialValue))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      return
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
