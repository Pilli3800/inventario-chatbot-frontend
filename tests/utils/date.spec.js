import { describe, expect, it } from 'vitest'
import { formatDateTime } from '@/utils/date'

describe('formatDateTime', () => {
  it('formatea fechas y muestra guion sin valor', () => {
    expect(formatDateTime('2026-06-12T14:30:00')).toBe('12/06/2026 14:30')
    expect(formatDateTime(null)).toBe('—')
  })
})
