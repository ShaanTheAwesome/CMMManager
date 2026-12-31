/** plural(1, 'day') -> "1 day", plural(3, 'day') -> "3 days". */
export function plural(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? '' : 's'}`
}
