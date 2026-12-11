import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.13:1',
  releaseNotes: {
    en_US:
      'Uptime Kuma stops without waiting for a running health check to finish.',
    es_ES:
      'Uptime Kuma se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'Uptime Kuma wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'Uptime Kuma zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'Uptime Kuma s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {},
})
