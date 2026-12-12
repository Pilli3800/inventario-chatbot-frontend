import { describe, expect, it } from 'vitest'
import { authRoutes } from '@/router/auth.routes'

describe('authRoutes', () => {
  it('define login', () => {
    expect(authRoutes[0]).toMatchObject({ path: '/login', name: 'login' })
  })
})
