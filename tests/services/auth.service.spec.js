import { describe, expect, it, vi } from 'vitest'
import axios from 'axios'
import { authService } from '@/services/auth.service'
import { expectPatch } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { post: vi.fn(), patch: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

describe('authService', () => {
  it('retorna el token del login', async () => {
    axios.post.mockResolvedValue({ data: { content: { token: 'jwt' } } })
    await expect(authService.login({ identUsuario: 'u1', password: 'pw' })).resolves.toBe('jwt')
    expect(axios.post).toHaveBeenCalledWith('http://localhost:8080/api/auth/login', { identUsuario: 'u1', password: 'pw' })
  })

  it('cambia password con token', async () => {
    await expectPatch({
      call: () => authService.changePassword({ actualPassword: 'a', nuevaPassword: 'b' }),
      axios,
      url: 'http://localhost:8080/api/auth/cambiar-password',
      payload: { actualPassword: 'a', nuevaPassword: 'b' }
    })
  })
})
