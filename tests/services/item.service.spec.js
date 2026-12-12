import { describe, expect, it, vi } from 'vitest'
import axios from 'axios'
import { getItemImageUrl, itemService } from '@/services/item.service'
import { expectDelete, expectGet, expectPatch, expectPost, expectPut } from '../helpers/http-service'

vi.mock('axios', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), patch: vi.fn(), delete: vi.fn() } }))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ token: 'Bearer test-token' }) }))

const API = 'http://localhost:8080/api/logistica/items'

describe('getItemImageUrl', () => {
  it('normaliza urls de imagen', () => {
    expect(getItemImageUrl()).toBeNull()
    expect(getItemImageUrl('https://cdn/img.png')).toBe('https://cdn/img.png')
    expect(getItemImageUrl('/media/img.png')).toBe('http://localhost:8080/media/img.png')
  })
})

describe('itemService', () => {
  it('gestiona items', async () => {
    await expectGet({ call: () => itemService.search({ nombre: 'Cable' }), axios, url: API, params: { nombre: 'Cable' } })
    await expectGet({ call: () => itemService.get('I1'), axios, url: `${API}/I1` })
    await expectPost({ call: () => itemService.create({ nombre: 'Cable' }), axios, url: API, payload: { nombre: 'Cable' } })
    await expectPut({ call: () => itemService.update('I1', { nombre: 'Cable 2' }), axios, url: `${API}/I1`, payload: { nombre: 'Cable 2' } })
    await expectDelete({ call: () => itemService.deleteImage('I1'), axios, url: `${API}/I1/imagen` })
    await expectPatch({ call: () => itemService.activar('I1'), axios, url: `${API}/I1/activar` })
    await expectPatch({ call: () => itemService.desactivar('I1'), axios, url: `${API}/I1/desactivar` })
    await expectGet({ call: () => itemService.exportExcel({ tipo: 'H' }), axios, url: `${API}/export/excel`, params: { tipo: 'H' }, extra: { responseType: 'blob' } })
    await expectGet({ call: () => itemService.historial('I1'), axios, url: `${API}/I1/historial` })
  })

  it('sube imagen como multipart', async () => {
    const file = new File(['x'], 'img.png')
    await itemService.uploadImage('I1', file)
    expect(axios.put).toHaveBeenLastCalledWith(`${API}/I1/imagen`, expect.any(FormData), {
      headers: { Authorization: 'Bearer test-token', 'Content-Type': 'multipart/form-data' }
    })
  })
})
