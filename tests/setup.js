import { afterEach, vi } from 'vitest'

vi.mock('ant-design-vue', () => ({
  default: {},
  message: {
    success: vi.fn(),
    error: vi.fn(),
    warning: vi.fn(),
    info: vi.fn()
  },
  Modal: {
    confirm: vi.fn()
  }
}))

const IconStub = { name: 'IconStub', template: '<span />' }

vi.mock('@ant-design/icons-vue', () => ({
  HomeOutlined: IconStub,
  DashboardOutlined: IconStub,
  SettingOutlined: IconStub,
  DeploymentUnitOutlined: IconStub,
  RobotOutlined: IconStub,
  FileTextOutlined: IconStub,
  MessageOutlined: IconStub,
  BarChartOutlined: IconStub,
  DownOutlined: IconStub,
  MenuOutlined: IconStub,
  TeamOutlined: IconStub,
  UserOutlined: IconStub,
  SendOutlined: IconStub,
  EllipsisOutlined: IconStub,
  ExclamationCircleOutlined: IconStub,
  DownloadOutlined: IconStub,
  PercentageOutlined: IconStub,
  LockOutlined: IconStub,
  DeleteOutlined: IconStub,
  UploadOutlined: IconStub,
  ExportOutlined: IconStub,
  MailOutlined: IconStub
}))

const storage = new Map()

Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: vi.fn(key => storage.get(key) ?? null),
    setItem: vi.fn((key, value) => storage.set(key, String(value))),
    removeItem: vi.fn(key => storage.delete(key)),
    clear: vi.fn(() => storage.clear())
  },
  configurable: true
})

afterEach(() => {
  vi.clearAllMocks()
  localStorage.clear()
})
