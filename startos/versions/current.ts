import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.14:0',
  releaseNotes: {
    en_US:
      'Updated Uptime Kuma to 2.5.14. Fixes errors when several results for the same monitor are recorded at once, and includes security updates. Full notes: https://github.com/louislam/uptime-kuma/releases/tag/2.5.14',
    es_ES:
      'Uptime Kuma se ha actualizado a 2.5.14. Corrige errores al registrar a la vez varios resultados del mismo monitor e incluye actualizaciones de seguridad. Notas completas: https://github.com/louislam/uptime-kuma/releases/tag/2.5.14',
    de_DE:
      'Uptime Kuma wurde auf 2.5.14 aktualisiert. Behebt Fehler beim gleichzeitigen Speichern mehrerer Ergebnisse desselben Monitors und enthält Sicherheitsupdates. Vollständige Hinweise: https://github.com/louislam/uptime-kuma/releases/tag/2.5.14',
    pl_PL:
      'Zaktualizowano Uptime Kuma do 2.5.14. Naprawia błędy przy jednoczesnym zapisywaniu kilku wyników tego samego monitora i zawiera aktualizacje zabezpieczeń. Pełne informacje: https://github.com/louislam/uptime-kuma/releases/tag/2.5.14',
    fr_FR:
      'Uptime Kuma a été mis à jour vers 2.5.14. Corrige des erreurs lors de l’enregistrement simultané de plusieurs résultats d’un même moniteur et inclut des mises à jour de sécurité. Notes complètes : https://github.com/louislam/uptime-kuma/releases/tag/2.5.14',
  },
  migrations: {},
})
