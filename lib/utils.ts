import { faker } from '@faker-js/faker'
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateFromTemplate<T>(count: number, template: T): T[] {
  const fakerValue = (value: any): any => {
    switch (typeof value) {
      case "string":
        return faker.lorem.words(2)

      case "number":
        return faker.number.int({ min: 1, max: 9999 })

      case "boolean":
        return faker.datatype.boolean()

      case "object":
        if (Array.isArray(value)) return []         // keep arrays empty
        if (value === null) return null            // keep null same
        return generateFromTemplate(1, value)[0]   // nested object

      default:
        return null
    }
  }

  return Array.from({ length: count }, () => {
    const obj: any = {}
    for (const key in template) {
      obj[key] = fakerValue((template as any)[key])
    }
    return obj
  })
}
