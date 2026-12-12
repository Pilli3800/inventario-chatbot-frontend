import { describe, expect, it } from 'vitest'
import { userRules } from '@/validation/user.rules'

describe('userRules', () => {
  it('define reglas requeridas de usuario', () => {
    expect(userRules.email).toEqual(expect.arrayContaining([expect.objectContaining({ required: true }), expect.objectContaining({ type: 'email' })]))
    expect(userRules.dni[1].pattern.test('12345678')).toBe(true)
    expect(userRules.dni[1].pattern.test('123')).toBe(false)
    expect(userRules.nombres[1].pattern.test('Juan Perez')).toBe(true)
    expect(userRules.nombres[1].pattern.test('Juan1')).toBe(false)
    expect(userRules.apellidos[1].pattern.test('Garcia')).toBe(true)
    expect(userRules.roles[0].required).toBe(true)
  })
})
