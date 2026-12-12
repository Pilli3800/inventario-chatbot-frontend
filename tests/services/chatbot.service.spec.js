import { describe, expect, it, vi } from 'vitest'
import axios from 'axios'
import { chatbotService } from '@/services/chatbot.service'
import { AUTH_HEADER, expectGet } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/ia/chat'

describe('chatbotService', () => {
  it('envia mensaje y guarda sessionId', async () => {
    axios.post.mockResolvedValue({ data: { content: { sessionId: 's1' } } })
    await chatbotService.sendMessage('hola', { ruta: '/home' })
    expect(axios.post).toHaveBeenCalledWith(API, { sessionId: null, message: 'hola', contextoPantalla: { ruta: '/home' } }, {
      headers: { Authorization: 'Bearer test-token', 'Content-Type': 'application/json' }
    })
    expect(localStorage.getItem('sessionId')).toBe('s1')
  })

  it('no guarda sessionId si la respuesta no lo trae', async () => {
    localStorage.setItem('sessionId', 's0')
    axios.post.mockResolvedValue({ data: { content: {} } })

    await chatbotService.sendMessage('hola', { ruta: '/home' })

    expect(axios.post).toHaveBeenCalledWith(API, { sessionId: 's0', message: 'hola', contextoPantalla: { ruta: '/home' } }, {
      headers: { Authorization: 'Bearer test-token', 'Content-Type': 'application/json' }
    })
    expect(localStorage.getItem('sessionId')).toBe('s0')
  })

  it('usa sessionId existente para historial y delete', async () => {
    localStorage.setItem('sessionId', 's1')
    await expectGet({ call: () => chatbotService.getHistorial(), axios, url: `${API}/s1/historial` })
    await chatbotService.deleteSession()
    expect(axios.delete).toHaveBeenCalledWith(`${API}/s1`, AUTH_HEADER)
  })

  it('retorna null sin sessionId y limpia sesion', async () => {
    await expect(chatbotService.getHistorial()).resolves.toBeNull()
    await expect(chatbotService.deleteSession()).resolves.toBeNull()
    localStorage.setItem('sessionId', 's1')
    chatbotService.clearSession()
    expect(localStorage.getItem('sessionId')).toBeNull()
  })

  it('consulta dashboard', async () => {
    await expectGet({ call: () => chatbotService.getDashboard({ desde: '2026-01-01' }), axios, url: `${API}/dashboard`, params: { desde: '2026-01-01' } })
  })
})
