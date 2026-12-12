import { describe, it, vi } from 'vitest'
import axios from 'axios'
import { userService } from '@/services/user.service'
import { expectGet } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/users'

describe('userService', () => {
  it('busca y obtiene usuarios', async () => {
    await expectGet({ call: () => userService.search({ rol: 'A' }), axios, url: API, params: { rol: 'A' } })
    await expectGet({ call: () => userService.get('u1'), axios, url: `${API}/u1` })
  })
})
