export function cn(...classes: Array<string | undefined | false | null | Record<string, boolean>>) {
  return classes
    .flatMap(cls => {
      if (!cls) return []
      if (typeof cls === 'string') return cls
      return Object.entries(cls)
        .filter(([, value]) => Boolean(value))
        .map(([key]) => key)
    })
    .join(' ')
}

