import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.13:0',
  releaseNotes: {
    en_US:
      'Updated Uptime Kuma to 2.5.13. Fixes SNMPv3 monitors losing their session settings and username, makes browser-based monitors reject the distrusted eMudhra certificate authority, and updates dependencies for security. Full release notes: https://github.com/louislam/uptime-kuma/releases/tag/2.5.13',
    es_ES:
      'Uptime Kuma actualizado a 2.5.13. Corrige que los monitores SNMPv3 perdieran su configuración de sesión y su nombre de usuario, hace que los monitores basados en navegador rechacen la autoridad de certificación eMudhra, que ya no es de confianza, y actualiza dependencias por seguridad. Notas de la versión completas: https://github.com/louislam/uptime-kuma/releases/tag/2.5.13',
    de_DE:
      'Uptime Kuma auf 2.5.13 aktualisiert. Behebt, dass SNMPv3-Monitore ihre Sitzungseinstellungen und ihren Benutzernamen verloren, lässt browserbasierte Monitore die nicht mehr vertrauenswürdige Zertifizierungsstelle eMudhra ablehnen und aktualisiert Abhängigkeiten aus Sicherheitsgründen. Vollständige Versionshinweise: https://github.com/louislam/uptime-kuma/releases/tag/2.5.13',
    pl_PL:
      'Zaktualizowano Uptime Kuma do 2.5.13. Naprawia utratę ustawień sesji i nazwy użytkownika przez monitory SNMPv3, sprawia, że monitory oparte na przeglądarce odrzucają niezaufany już urząd certyfikacji eMudhra, oraz aktualizuje zależności ze względów bezpieczeństwa. Pełne informacje o wydaniu: https://github.com/louislam/uptime-kuma/releases/tag/2.5.13',
    fr_FR:
      "Uptime Kuma mis à jour vers 2.5.13. Corrige la perte des paramètres de session et du nom d'utilisateur des moniteurs SNMPv3, fait rejeter par les moniteurs basés sur un navigateur l'autorité de certification eMudhra, qui n'est plus de confiance, et met à jour des dépendances pour la sécurité. Notes de version complètes : https://github.com/louislam/uptime-kuma/releases/tag/2.5.13",
  },
  migrations: {},
})
