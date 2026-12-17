import { existsSync } from 'fs'
import { rm, writeFile } from 'fs/promises'
import { i18n } from './i18n'
import { mainHostId } from './interfaces'
import { sdk } from './sdk'
import { MIGRATION_MARKER, uiPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info('Starting Uptime Kuma')

  const uiAddress = await sdk.host
    .getBridgeAddress(effects, {
      hostId: mainHostId,
      internalPort: uiPort,
      ssl: false,
    })
    .const()
  const uiUrl = uiAddress === null ? null : `http://${uiAddress}`

  // The StartOS root CA, extracted from a generated fullchain
  // ([leaf, intermediate, root]). Subcontainers can't bind-mount host paths,
  // so the PEM is written into the `main` volume (mounted at /app/data) for
  // NODE_EXTRA_CA_CERTS. `.const()` re-runs main if the CA rotates.
  const [, , rootCa] = await sdk
    .getSslCertificate(effects, ['127.0.0.1'])
    .const()
  await writeFile('/media/startos/volumes/main/startos-root-ca.crt', rootCa)

  const daemons = sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: sdk.SubContainer.of(
      effects,
      {
        imageId: 'main',
      },
      sdk.Mounts.of().mountVolume({
        volume: sdk.volumes.main,
        subpath: null,
        mountpoint: '/app/data',
        readonly: false,
      }),
      'main',
    ),
    exec: {
      command: sdk.useEntrypoint(),
      env: {
        NODE_EXTRA_CA_CERTS: '/app/data/startos-root-ca.crt',
      },
      cwd: '/app',
    },
    ready: {
      display: i18n('Web Interface'),
      fn: (signal) =>
        uiUrl
          ? sdk.healthCheck.checkWebUrl(effects, uiUrl, {
              signal,
              successMessage: i18n('The web interface is ready'),
              errorMessage: i18n('The web interface is unreachable'),
            })
          : Promise.resolve({
              result: 'starting' as const,
              message: i18n('The web interface is unreachable'),
            }),
    },
    requires: [],
  })

  if (!existsSync(MIGRATION_MARKER)) return daemons

  return daemons.addHealthCheck('migration', {
    ready: {
      display: i18n('Database Migration'),
      fn: async (signal) => {
        try {
          if (uiUrl) {
            const res = await fetch(`${uiUrl}/api/entry-page`, { signal })
            if (res.ok) {
              rm(MIGRATION_MARKER, { force: true }).catch(console.error)
              return {
                result: 'success' as const,
                message: i18n('Database migration complete'),
              }
            }
          }
        } catch {}

        return {
          result: 'loading' as const,
          message: i18n(
            'Database migration in progress. This may take a long time. Do NOT restart.',
          ),
        }
      },
    },
    requires: [],
  })
})
