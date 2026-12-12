import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useChatStore } from '@/stores/chat.store'

describe('chat.store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('crea, inicializa y reinicia mensajes', () => {
    const store = useChatStore()

    expect(store.createMessage('user', 'hola')).toEqual({ id: 1, role: 'user', content: 'hola' })
    store.ensureInitial('inicio')
    expect(store.messages).toHaveLength(1)
    store.ensureInitial('otro')
    expect(store.messages).toHaveLength(1)

    store.reset('nuevo')
    expect(store.messages).toEqual([{ id: 1, role: 'assistant', content: 'nuevo' }])
  })

  it('setea mensajes y estados', () => {
    const store = useChatStore()

    store.setMessages([{ role: 'user', message: 'm1' }, { role: 'assistant', message: 'm2' }])
    expect(store.messages.map(message => message.id)).toEqual([1, 2])
    expect(store.pushMessage('user', 'm3')).toEqual({ id: 3, role: 'user', content: 'm3' })

    localStorage.setItem('sessionId', 's1')
    store.syncSession()
    store.setLoading(true)
    store.setTyping(true)

    expect(store.hasSession).toBe(true)
    expect(store.loading).toBe(true)
    expect(store.typing).toBe(true)
  })
})
