import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useAuthStore } from '@/stores/auth.store'
import { usePermissions } from '@/composables/usePermissions'

describe('usePermissions', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('expone permisos computados segun roles', () => {
    const authStore = useAuthStore()
    authStore.roles = ['ROLE_LOGISTICA']
    const permissions = usePermissions()

    expect(permissions.canCreate.value).toBe(true)
    expect(permissions.canEdit.value).toBe(true)
    expect(permissions.canDelete.value).toBe(true)
    expect(permissions.canToggle.value).toBe(true)
    expect(permissions.canView.value).toBe(true)
    expect(permissions.canReport.value).toBe(true)
    expect(permissions.canCreateMovimiento.value).toBe(true)
    expect(permissions.canCreateSolicitud.value).toBe(false)
    expect(permissions.canManageSolicitudes.value).toBe(true)
    expect(permissions.canAudit.value).toBe(false)
    expect(permissions.canViewList.value).toBe(false)
    expect(permissions.canViewItemHistory.value).toBe(true)
  })
})
