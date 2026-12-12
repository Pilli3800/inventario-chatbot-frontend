import { describe, expect, it } from 'vitest'
import { iaRoutes } from '@/router/ia.routes'

describe('iaRoutes', () => {
  it('define chat IA', () => {
    expect(iaRoutes[0]).toMatchObject({ path: 'ia/chat', name: 'chat-ia' })
  })
})
