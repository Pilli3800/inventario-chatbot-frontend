import { describe, expect, it } from 'vitest'
import { menuItems } from '@/config/menu.config'

describe('menuItems', () => {
  it('define menu principal y rutas clave', () => {
    expect(menuItems.map(item => item.key)).toEqual(['home', 'dashboard', 'administracion', 'logistica', 'solicitudes', 'ia'])
    expect(menuItems.find(item => item.key === 'logistica').children.map(item => item.route)).toContain('/logistica/items')
    expect(menuItems.find(item => item.key === 'ia').children[0]).toMatchObject({ key: 'chat', route: '/ia/chat' })
  })
})
