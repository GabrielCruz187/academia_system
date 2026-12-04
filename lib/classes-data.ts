export interface ClassSchedule {
  day: string
  period: string
  time: string
  level: string
  minAge: number
  maxAge: number
  ageLabel: string
  displayName: string
}

function makeClass(
  day: string,
  period: string,
  time: string,
  level: string,
  minAge: number,
  maxAge: number,
  ageLabel: string,
): ClassSchedule {
  return {
    day,
    period,
    time,
    level,
    minAge,
    maxAge,
    ageLabel,
    displayName: `${day} de ${period.toLowerCase()}, ${time} - ${level} (${ageLabel})`,
  }
}

export const BALLET_CLASSES: ClassSchedule[] = [
  // Terça-feira - manhã
  makeClass("Terça-feira", "Manhã", "9:00", "Infantil 2", 7, 9, "7, 8 e 9 anos"),
  makeClass("Terça-feira", "Manhã", "10:00", "Infantil 1", 4, 6, "4, 5 e 6 anos"),
  // Terça-feira - tarde
  makeClass("Terça-feira", "Tarde", "14:00", "Adulta", 15, 17, "15, 16 e 17 anos"),
  makeClass("Terça-feira", "Tarde", "15:00", "Intermediária 2", 10, 12, "10, 11 e 12 anos"),
  // Sábado - manhã
  makeClass("Sábado", "Manhã", "8:00", "Intermediária 1", 13, 14, "13 e 14 anos"),
  makeClass("Sábado", "Manhã", "9:00", "Infantil 1", 4, 6, "4, 5 e 6 anos"),
  makeClass("Sábado", "Manhã", "10:00", "Infantil 2", 7, 9, "7, 8 e 9 anos"),
]

// Calculate age based on birthdate
export function calculateAge(birthdate: string): number {
  const today = new Date()
  const birth = new Date(birthdate)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }

  return age
}

// Get classes available for a specific age
export function getAvailableClasses(age: number): ClassSchedule[] {
  return BALLET_CLASSES.filter((classItem) => age >= classItem.minAge && age <= classItem.maxAge)
}
