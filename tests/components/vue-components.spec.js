import { beforeEach, describe, expect, it, vi } from 'vitest'
import { shallowMount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { nextTick } from 'vue'
import { useAuthStore } from '@/stores/auth.store'

const { pageResponse, blobResponse, okResponse, serviceMock } = vi.hoisted(() => {
  const pageResponse = {
    data: {
      content: [],
      totalElements: 0
    },
    headers: {}
  }

  const blobResponse = {
    data: new Blob(['test']),
    headers: {
      'content-disposition': 'attachment; filename="test.xlsx"'
    }
  }

  const okResponse = {
    data: {
      content: {
        messages: [],
        nombre: 'Nombre',
        tipo: 'Tipo',
        stockCritico: 1,
        codigoItem: 'I1',
        codigoProveedor: 'P1',
        codigoCuadrilla: 'C1',
        codigoServicio: 'S1',
        codigoSede: 'SD1',
        identUsuario: 'user1',
        detalles: []
      }
    },
    headers: {}
  }

  const serviceMock = {
    search: vi.fn(() => Promise.resolve(pageResponse)),
    get: vi.fn(() => Promise.resolve(okResponse)),
    getSedes: vi.fn(() => Promise.resolve(pageResponse)),
    getActivas: vi.fn(() => Promise.resolve(pageResponse)),
    getSede: vi.fn(() => Promise.resolve(okResponse)),
    getById: vi.fn(() => Promise.resolve(okResponse)),
    getBySolicitudId: vi.fn(() => Promise.resolve(okResponse)),
    getDashboard: vi.fn(() => Promise.resolve({ data: { content: {} } })),
    getRoles: vi.fn(() => Promise.resolve({ data: { content: [] } })),
    getHistorial: vi.fn(() => Promise.resolve(okResponse)),
    getAnomalias: vi.fn(() => Promise.resolve({ data: { content: { resultados: [] } } })),
    getEvolucion: vi.fn(() => Promise.resolve({ data: { content: { resultados: [] } } })),
    getProyeccion: vi.fn(() => Promise.resolve({ data: { content: { resultados: [] } } })),
    getAlertas: vi.fn(() => Promise.resolve({ data: { content: [] } })),
    create: vi.fn(() => Promise.resolve(okResponse)),
    update: vi.fn(() => Promise.resolve(okResponse)),
    actualizarSede: vi.fn(() => Promise.resolve(okResponse)),
    activar: vi.fn(() => Promise.resolve(okResponse)),
    desactivar: vi.fn(() => Promise.resolve(okResponse)),
    activarSede: vi.fn(() => Promise.resolve(okResponse)),
    desactivarSede: vi.fn(() => Promise.resolve(okResponse)),
    asignar: vi.fn(() => Promise.resolve(okResponse)),
    eliminar: vi.fn(() => Promise.resolve(okResponse)),
    uploadImage: vi.fn(() => Promise.resolve(okResponse)),
    deleteImage: vi.fn(() => Promise.resolve(okResponse)),
    resetPassword: vi.fn(() => Promise.resolve(okResponse)),
    changePassword: vi.fn(() => Promise.resolve(okResponse)),
    login: vi.fn(() => Promise.resolve('token')),
    sendMessage: vi.fn(() => Promise.resolve({ data: { content: 'respuesta' } })),
    deleteSession: vi.fn(() => Promise.resolve({ data: { content: 'ok' } })),
    clearSession: vi.fn(),
    historial: vi.fn(() => Promise.resolve(pageResponse)),
    exportExcel: vi.fn(() => Promise.resolve(blobResponse)),
    exportExcelAuditoria: vi.fn(() => Promise.resolve(blobResponse)),
    descargarPdf: vi.fn(() => Promise.resolve(blobResponse)),
    descargarExcel: vi.fn(() => Promise.resolve(blobResponse)),
    generarPorSolicitud: vi.fn(() => Promise.resolve(okResponse)),
    aprobar: vi.fn(() => Promise.resolve(okResponse)),
    rechazar: vi.fn(() => Promise.resolve(okResponse)),
    entregar: vi.fn(() => Promise.resolve(okResponse)),
    devolver: vi.fn(() => Promise.resolve(okResponse)),
    cerrarSinDevolucion: vi.fn(() => Promise.resolve(okResponse))
  }

  return { pageResponse, blobResponse, okResponse, serviceMock }
})

vi.mock('vue-router', () => ({
  RouterLink: { name: 'RouterLink', template: '<a><slot /></a>' },
  RouterView: { name: 'RouterView', template: '<div />' },
  useRoute: () => ({
    path: '/home',
    name: 'home',
    params: {},
    query: {},
    matched: []
  }),
  useRouter: () => ({
    currentRoute: {
      value: {
        fullPath: '/home'
      }
    },
    push: vi.fn(),
    replace: vi.fn()
  }),
  createRouter: vi.fn(() => ({
    beforeEach: vi.fn(),
    getRoutes: vi.fn(() => [])
  })),
  createWebHistory: vi.fn(() => ({}))
}))

vi.mock('vue-echarts', () => ({
  default: {
    name: 'VChart',
    template: '<div />',
    props: ['option', 'loading', 'autoresize']
  }
}))

vi.mock('echarts/core', () => ({ use: vi.fn() }))
vi.mock('echarts/renderers', () => ({ CanvasRenderer: {} }))
vi.mock('echarts/charts', () => ({ BarChart: {}, LineChart: {}, PieChart: {} }))
vi.mock('echarts/components', () => ({
  GridComponent: {},
  LegendComponent: {},
  TooltipComponent: {}
}))

vi.mock('@/services/admin-cuadrilla.service', () => ({ adminCuadrillaService: serviceMock }))
vi.mock('@/services/admin-inventario-sede.service', () => ({ adminInventarioSedeService: serviceMock }))
vi.mock('@/services/admin-item.service', () => ({ adminItemService: serviceMock }))
vi.mock('@/services/admin-sede.service', () => ({ adminSedeService: serviceMock }))
vi.mock('@/services/admin-servicio.service', () => ({ adminServicioService: serviceMock }))
vi.mock('@/services/admin-user.service', () => ({ adminUserService: serviceMock }))
vi.mock('@/services/auth.service', () => ({ authService: serviceMock }))
vi.mock('@/services/chatbot.service', () => ({ chatbotService: serviceMock }))
vi.mock('@/services/comprobante-devolucion.service', () => ({ comprobanteDevolucionService: serviceMock }))
vi.mock('@/services/consumo-ml.service', () => ({ consumoMlService: serviceMock }))
vi.mock('@/services/conteo-fisico.service', () => ({ conteoFisicoService: serviceMock }))
vi.mock('@/services/cuadrilla.service', () => ({ cuadrillaService: serviceMock }))
vi.mock('@/services/factura-compra.service', () => ({ facturaCompraService: serviceMock }))
vi.mock('@/services/inventario-sede.service', () => ({ inventarioSedeService: serviceMock }))
vi.mock('@/services/inventario-servicio.service', () => ({ inventarioServicioService: serviceMock }))
vi.mock('@/services/item.service', () => ({ itemService: serviceMock, getItemImageUrl: vi.fn(value => value || null) }))
vi.mock('@/services/movimientos.service', () => ({ movimientosService: serviceMock }))
vi.mock('@/services/proveedor.service', () => ({ proveedorService: serviceMock }))
vi.mock('@/services/sede.service', () => ({ sedeService: serviceMock }))
vi.mock('@/services/servicio.service', () => ({ servicioService: serviceMock }))
vi.mock('@/services/solicitud-items.service', () => ({ solicitudItemsService: serviceMock }))
vi.mock('@/services/user.service', () => ({ userService: serviceMock }))
vi.mock('@/services/vale-salida.service', () => ({ valeSalidaService: serviceMock }))

const componentModules = import.meta.glob('../../src/**/*.vue', {
  eager: true,
  import: 'default'
})

const antStubs = [
  'a-alert',
  'a-avatar',
  'a-button',
  'a-card',
  'a-col',
  'a-date-picker',
  'a-descriptions',
  'a-descriptions-item',
  'a-divider',
  'a-dropdown',
  'a-drawer',
  'a-form',
  'a-form-item',
  'a-input',
  'a-input-number',
  'a-image',
  'a-layout',
  'a-layout-content',
  'a-layout-header',
  'a-layout-sider',
  'a-list',
  'a-list-item',
  'a-menu',
  'a-menu-divider',
  'a-menu-item',
  'a-modal',
  'a-popconfirm',
  'a-row',
  'a-select',
  'a-select-option',
  'a-segmented',
  'a-space',
  'a-statistic',
  'a-switch',
  'a-table',
  'a-table-column',
  'a-tag',
  'a-textarea',
  'a-tooltip',
  'a-spin',
  'a-empty',
  'a-collapse',
  'a-collapse-panel',
  'a-timeline',
  'a-timeline-item',
  'a-typography-text',
  'a-upload',
  'router-link',
  'router-view',
  'v-chart'
]

const stubs = Object.fromEntries(
  antStubs.map(name => [name, { name, template: '<div />' }])
)

const props = {
  open: false,
  data: [],
  dashboard: {},
  seriesPorFecha: [],
  itemsMasMovidos: [],
  stockMovido: [],
  topUsuarios: [],
  consultasPorFecha: [],
  solicitudesPorServicio: [],
  solicitudesPorEstado: [],
  topCuadrillas: [],
  loading: false,
  pagination: { current: 1, pageSize: 5, total: 0 },
  record: {},
  codigoItem: 'I1',
  codigoProveedor: 'P1',
  codigoCuadrilla: 'C1',
  codigoServicio: 'S1',
  codigoSede: 'SD1',
  identUsuario: 'user1',
  numeroFactura: 'F1',
  idMovimiento: 1,
  idSolicitud: 1,
  idConteo: 1,
  showWelcome: false,
  collapsed: false
}

describe('componentes y vistas Vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    const authStore = useAuthStore()
    authStore.ident = 'tester'
    authStore.roles = ['ROLE_ADMINISTRACION', 'ROLE_LOGISTICA', 'ROLE_GERENCIA', 'ROLE_JEFE_CUADRILLA']
    authStore.token = 'Bearer test-token'

    globalThis.URL.createObjectURL = vi.fn(() => 'blob:test')
    globalThis.URL.revokeObjectURL = vi.fn()
    Element.prototype.scrollTo = vi.fn()
  })

  it.each(Object.entries(componentModules))('monta %s', async (_path, component) => {
    const pinia = createPinia()
    setActivePinia(pinia)
    const authStore = useAuthStore()
    authStore.ident = 'tester'
    authStore.roles = ['ROLE_ADMINISTRACION', 'ROLE_LOGISTICA', 'ROLE_GERENCIA', 'ROLE_JEFE_CUADRILLA']
    authStore.token = 'Bearer test-token'

    const wrapper = shallowMount(component, {
      props,
      global: {
        stubs,
        plugins: [pinia],
        mocks: {
          $route: { path: '/home', name: 'home', params: {}, matched: [] },
          $router: { push: vi.fn(), replace: vi.fn() }
        }
      }
    })

    await nextTick()

    expect(wrapper.exists()).toBe(true)
    wrapper.unmount()
  })
})
