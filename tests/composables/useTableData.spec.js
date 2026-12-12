import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { useTableData } from '@/composables/useTableData'

describe('useTableData', () => {
  it('carga datos limpiando filtros y aplicando sort por defecto', async () => {
    const service = vi.fn().mockResolvedValue({ data: { content: [{ id: 1 }], totalElements: 1 } })
    const table = useTableData({ service, defaultSort: { field: 'nombre', order: 'ascend' }, pageSize: 20 })

    await table.load({ nombre: 'A', vacio: '', nulo: null, indefinido: undefined })

    expect(service).toHaveBeenCalledWith({ nombre: 'A', sort: 'nombre,asc', page: 0, size: 20 })
    expect(table.data.value).toEqual([{ id: 1 }])
    expect(table.pagination.value.total).toBe(1)
    expect(table.loading.value).toBe(false)
  })

  it('maneja cambios de tabla y busqueda', async () => {
    const service = vi.fn().mockResolvedValue({ data: { content: [], totalElements: 0 } })
    const table = useTableData({ service })

    table.onSearch({ estado: 'ACTIVO' })
    await nextTick()
    expect(table.pagination.value.current).toBe(1)
    expect(table.filters.value).toEqual({ estado: 'ACTIVO' })

    table.onTableChange({ current: 2, pageSize: 5 }, {}, { field: 'fecha', order: 'descend' })
    await nextTick()
    expect(table.sorter.value).toEqual({ field: 'fecha', order: 'descend' })
    expect(service).toHaveBeenLastCalledWith({ estado: 'ACTIVO', sort: 'fecha,desc', page: 1, size: 5 })

    table.onTableChange({ current: 1, pageSize: 10 }, {}, {})
    await nextTick()
    expect(table.sorter.value).toBeNull()
  })

  it('respeta sort recibido y carga con filtros activos por defecto', async () => {
    const service = vi.fn().mockResolvedValue({ data: { content: [], totalElements: 0 } })
    const table = useTableData({ service, defaultSort: { field: 'nombre', order: 'ascend' } })

    table.filters.value = { estado: 'ACTIVO', sort: 'estado,desc' }
    await table.load()

    expect(service).toHaveBeenCalledWith({ estado: 'ACTIVO', sort: 'estado,desc', page: 0, size: 10 })
  })
})
