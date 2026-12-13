import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  getFeedURL: vi.fn(),
  checkForUpdates: vi.fn(),
  downloadUpdate: vi.fn(),
  quitAndInstall: vi.fn(),
  openExternal: vi.fn(),
}))
vi.mock('electron', () => ({ app: {}, shell: { openExternal: mocks.openExternal } }))
vi.mock('electron-updater', () => ({
  autoUpdater: mocks,
  UpdaterSignal: class { progress() {} },
  CancellationToken: class { cancel() {} },
}))
vi.mock('~/infra', () => ({ kGFW: Symbol('gfw') }))
vi.mock('~/settings', () => ({ kSettings: Symbol('settings') }))
vi.mock('./elevate', () => ({ ensureElevateExe: vi.fn() }))
import { ElectronUpdater } from './updater'

const staleRelease = {
  name: '0.74.0',
  date: '',
  body: '',
  files: [],
  newUpdate: true,
  operation: 'autoupdater',
}

function createApp(env = 'raw', os = 'linux') {
  return {
    env,
    version: '0.73.0',
    platform: { os },
    getLogger: () => ({ log: vi.fn(), warn: vi.fn(), error: vi.fn() }),
    registry: {
      get: vi.fn<() => Promise<any>>().mockResolvedValue({
        allowPrerelease: false,
        locale: 'en',
        appImageUpdateMode: 'external',
      }),
    },
    fetch: vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{
        tag_name: 'v0.74.0',
        name: 'Veloce 0.74.0',
        body: 'Veloce release notes',
        published_at: '2026-12-12T12:00:00Z',
        draft: false,
        prerelease: false,
        assets: [{
          name: 'Veloce-0.74.0-win32-x64.exe',
          browser_download_url: 'https://github.com/official-knightly/Veloce-MC/releases/download/v0.74.0/Veloce-0.74.0-win32-x64.exe',
        }],
      }],
      text: async () => '',
    }),
  }
}

describe('Veloce launcher updates', () => {
  beforeEach(() => vi.clearAllMocks())
  afterEach(() => vi.unstubAllEnvs())

  it('checks Windows NSIS updates through Veloce electron-updater feed', async () => {
    const app = createApp('raw', 'windows')
    mocks.checkForUpdates.mockResolvedValue({
      updateInfo: {
        version: '0.74.0',
        releaseNotes: 'Windows update',
        releaseDate: '2026-12-12T12:00:00Z',
        files: [{ url: 'https://example.test/Veloce-0.74.0-win32-x64.exe' }],
      },
    })

    const update = await new ElectronUpdater(app as any).checkUpdateTask()

    expect(update).toMatchObject({ name: '0.74.0', operation: 'autoupdater', newUpdate: true })
    expect(mocks.checkForUpdates).toHaveBeenCalledOnce()
    expect(app.fetch).not.toHaveBeenCalled()
  })

  it('discovers macOS DMG updates from Veloce Releases for manual installation', async () => {
    const app = createApp('raw', 'osx')
    const update = await new ElectronUpdater(app as any).checkUpdateTask()

    expect(update).toMatchObject({
      name: '0.74.0',
      body: 'Veloce release notes',
      operation: 'manual',
      newUpdate: true,
    })
    expect(update.files[0].name).toBe('Veloce-0.74.0-win32-x64.exe')
    expect(app.fetch).toHaveBeenCalledWith(
      'https://api.github.com/repos/official-knightly/Veloce-MC/releases?per_page=20',
      expect.objectContaining({
        headers: expect.objectContaining({ Accept: 'application/vnd.github+json' }),
      }),
    )
    expect(mocks.checkForUpdates).not.toHaveBeenCalled()
  })

  it('uses automatic GitHub updates on supported Linux package installs', async () => {
    const app = createApp('raw', 'linux')
    mocks.checkForUpdates.mockResolvedValue({
      updateInfo: { version: '0.74.0', releaseNotes: '', releaseDate: '', files: [] },
    })

    expect(await new ElectronUpdater(app as any).checkUpdateTask()).toMatchObject({
      operation: 'autoupdater',
      newUpdate: true,
    })
    expect(mocks.checkForUpdates).toHaveBeenCalledOnce()
    expect(app.fetch).not.toHaveBeenCalled()
  })

  it('falls back to a Veloce release page when the electron update feed is unavailable', async () => {
    const app = createApp('raw', 'windows')
    mocks.checkForUpdates.mockRejectedValue(new Error('latest.yml not found'))

    expect(await new ElectronUpdater(app as any).checkUpdateTask()).toMatchObject({
      operation: 'manual',
      name: '0.74.0',
      newUpdate: true,
    })
    expect(app.fetch).toHaveBeenCalledOnce()
  })

  it('keeps self-managed stable-path AppImages automatic and switches to manual when externally managed', async () => {
    vi.stubEnv('APPIMAGE', '/opt/veloce.AppImage')
    const settings = { appImageUpdateMode: 'self-managed' }
    const app = createApp('appimage', 'linux')
    app.registry.get.mockResolvedValue(settings)
    mocks.checkForUpdates.mockResolvedValue({
      updateInfo: { version: '0.74.0', releaseNotes: '', releaseDate: '', files: [] },
    })
    const updater = new ElectronUpdater(app as any)

    expect(await updater.checkUpdateTask()).toMatchObject({ operation: 'autoupdater' })
    await updater.downloadUpdate(staleRelease)
    expect(mocks.downloadUpdate).toHaveBeenCalledOnce()
    await updater.installUpdateAndQuit(staleRelease)
    expect(mocks.quitAndInstall).toHaveBeenCalledOnce()

    settings.appImageUpdateMode = 'external'
    mocks.downloadUpdate.mockClear()
    mocks.quitAndInstall.mockClear()

    await updater.downloadUpdate(staleRelease)
    await updater.installUpdateAndQuit(staleRelease)
    expect(mocks.downloadUpdate).not.toHaveBeenCalled()
    expect(mocks.quitAndInstall).not.toHaveBeenCalled()
    expect(await updater.checkUpdateTask()).toMatchObject({ operation: 'manual' })
  })

  it('keeps versioned AppImage paths manual and blocks stale Asar installation', async () => {
    vi.stubEnv('APPIMAGE', '/opt/veloce-0.73.0.AppImage')
    const app = createApp('appimage', 'linux')
    app.registry.get.mockResolvedValue({ appImageUpdateMode: 'self-managed' })
    const updater = new ElectronUpdater(app as any)

    expect(await updater.checkUpdateTask()).toMatchObject({ operation: 'manual' })
    expect(mocks.checkForUpdates).not.toHaveBeenCalled()

    vi.stubEnv('APPIMAGE', '/opt/veloce.AppImage')
    await updater.installUpdateAndQuit({ ...staleRelease, operation: 'asar' })
    expect(mocks.quitAndInstall).not.toHaveBeenCalled()
  })

  it.each(['autoupdater', 'asar', 'manual'])('opens Veloce Releases for a stale %s update on an external AppImage', async (operation) => {
    const app = createApp('appimage', 'linux')
    const updater = new ElectronUpdater(app as any)
    const release = { ...staleRelease, operation }

    await updater.downloadUpdate(release)
    await updater.installUpdateAndQuit(release)

    expect(mocks.downloadUpdate).not.toHaveBeenCalled()
    expect(mocks.quitAndInstall).not.toHaveBeenCalled()
    expect(mocks.openExternal).toHaveBeenCalledTimes(2)
    expect(mocks.openExternal).toHaveBeenCalledWith(
      'https://github.com/official-knightly/Veloce-MC/releases/latest',
    )
  })
})
