export type IncidentPhase = "PREVENTION" | "DETECTION" | "RESPONSE" | "RECOVERY";

export interface PlaybookStep {
  id: string;
  phase: IncidentPhase;
  title: string;
  description: string;
  actionRequired: string;
  isCritical: boolean;
}

export interface PlaybookDefinition {
  type: string;
  title: string;
  shortDescription: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM";
  estimatedTime: string;
  steps: PlaybookStep[];
}

export const INCIDENT_PLAYBOOKS: Record<string, PlaybookDefinition> = {
  ACCOUNT_TAKEOVER: {
    type: "ACCOUNT_TAKEOVER",
    title: "Compromiso de Cuenta Corporativa (Google / Microsoft / Hosting)",
    shortDescription: "Sospecha o confirmación de acceso no autorizado a una cuenta corporativa de correo o administración.",
    severity: "CRITICAL",
    estimatedTime: "30-45 minutos",
    steps: [
      {
        id: "ato-1",
        phase: "RESPONSE",
        title: "1. Aislar y revocar todas las sesiones activas",
        description: "Expulsar de inmediato a cualquier usuario conectado en todos los dispositivos.",
        actionRequired: "En el panel de administración (Google Admin o Microsoft 365 Entra ID), seleccionar el usuario y pulsar 'Cerrar todas las sesiones'.",
        isCritical: true,
      },
      {
        id: "ato-2",
        phase: "RESPONSE",
        title: "2. Restablecer la contraseña inmediatamente",
        description: "Generar una contraseña nueva, única y robusta (mínimo 16 caracteres alfanuméricos con símbolos).",
        actionRequired: "Cambiar la contraseña desde un dispositivo seguro y no comprometido.",
        isCritical: true,
      },
      {
        id: "ato-3",
        phase: "RESPONSE",
        title: "3. Activar y forzar Autenticación de Doble Factor (MFA / 2FA)",
        description: "Exigir una aplicación de autenticación (Google Authenticator, Microsoft Authenticator) o llave física FIDO2.",
        actionRequired: "Revocar métodos 2FA antiguos que el atacante pudiera haber añadido y registrar uno nuevo.",
        isCritical: true,
      },
      {
        id: "ato-4",
        phase: "DETECTION",
        title: "4. Auditar reglas de reenvío automático de correo",
        description: "Los atacantes suelen crear reglas ocultas para reenviarse copias de todas las facturas y correos entrantes.",
        actionRequired: "En Outlook o Gmail Web, ir a Configuración > Reglas / Reenvío y eliminar cualquier regla desconocida.",
        isCritical: true,
      },
      {
        id: "ato-5",
        phase: "DETECTION",
        title: "5. Revisar el registro de inicios de sesión recientes",
        description: "Identificar direcciones IP atacantes, países de procedencia y fecha exacta del primer acceso sospechoso.",
        actionRequired: "Descargar los logs de inicio de sesión de los últimos 30 días para preservarlos como evidencia.",
        isCritical: false,
      },
      {
        id: "ato-6",
        phase: "RECOVERY",
        title: "6. Notificar a contactos o clientes potencialmente contactados",
        description: "Si el atacante envió correos fraudulentos, avisar a los destinatarios para evitar transferencias bancarias engañosas.",
        actionRequired: "Emitir una alerta de seguridad por canal alternativo indicando que no deben procesar solicitudes sospechosas.",
        isCritical: true,
      },
      {
        id: "ato-7",
        phase: "PREVENTION",
        title: "7. Aplicar políticas de acceso condicional y contraseñas",
        description: "Bloquear inicios de sesión desde países no habituales y prohibir contraseñas repetidas en la organización.",
        actionRequired: "Habilitar políticas de seguridad organizacionales en el panel vCISO de CYBERCHECK.",
        isCritical: false,
      },
    ],
  },
  PHISHING_ATTACK: {
    type: "PHISHING_ATTACK",
    title: "Interacción con Mensaje o Correo de Phishing",
    shortDescription: "Un empleado hizo clic en un enlace engañoso o descargó un adjunto malicioso.",
    severity: "HIGH",
    estimatedTime: "20 minutos",
    steps: [
      {
        id: "phi-1",
        phase: "RESPONSE",
        title: "1. Aislar el equipo de la red (Desconectar Wi-Fi / Ethernet)",
        description: "Cortar la conectividad del dispositivo para evitar que un posible malware se comunique con servidores de control o se propague.",
        actionRequired: "Desactivar Wi-Fi o desenchufar el cable de red del dispositivo afectado de inmediato.",
        isCritical: true,
      },
      {
        id: "phi-2",
        phase: "RESPONSE",
        title: "2. Cambiar contraseñas si fueron ingresadas en la página falsa",
        description: "Si el usuario introdujo claves en el sitio clonado, esas contraseñas ya están en manos de los atacantes.",
        actionRequired: "Cambiar la contraseña desde un segundo dispositivo no infectado (ej. teléfono celular).",
        isCritical: true,
      },
      {
        id: "phi-3",
        phase: "DETECTION",
        title: "3. Ejecutar análisis completo de antivirus / antimalware",
        description: "Escanear el sistema operativo en busca de troyanos o keyloggers descargados.",
        actionRequired: "Correr Windows Defender / Malwarebytes con un escaneo completo sin reconectar a la red corporativa.",
        isCritical: true,
      },
      {
        id: "phi-4",
        phase: "RECOVERY",
        title: "4. Bloquear el dominio malicioso en el firewall y DNS",
        description: "Evitar que otros compañeros de la empresa caigan en el mismo señuelo.",
        actionRequired: "Agregar la URL fraudulenta a la lista negra del router o DNS protector de la empresa.",
        isCritical: false,
      },
      {
        id: "phi-5",
        phase: "PREVENTION",
        title: "5. Capacitación rápida del equipo sobre el señuelo detectado",
        description: "Compartir captura del correo falso explicando las pistas que delataban el engaño.",
        actionRequired: "Usar el Analizador de Phishing de CYBERCHECK para capacitar a los colaboradores.",
        isCritical: false,
      },
    ],
  },
  RANSOMWARE_SUSPECTED: {
    type: "RANSOMWARE_SUSPECTED",
    title: "Sospecha o Brote de Ransomware (Secuestro de Archivos)",
    shortDescription: "Archivos con extensiones extrañas, notas de rescate o lentitud masiva en discos de red.",
    severity: "CRITICAL",
    estimatedTime: "Inmediato - 60 minutos",
    steps: [
      {
        id: "ran-1",
        phase: "RESPONSE",
        title: "1. Desconexión física inmediata de la red",
        description: "Apagar el switch principal o desconectar todos los equipos afectados de la red local para detener el cifrado lateral.",
        actionRequired: "Desenchufar cables de red y apagar Wi-Fi de toda la oficina de forma urgente.",
        isCritical: true,
      },
      {
        id: "ran-2",
        phase: "RESPONSE",
        title: "2. No apagar los equipos (Hibernar o suspender)",
        description: "Apagar abruptamente puede borrar claves de cifrado en la memoria RAM que podrían servir para descifrar.",
        actionRequired: "Desconectar de la red pero no formatear ni reiniciar los servidores.",
        isCritical: true,
      },
      {
        id: "ran-3",
        phase: "DETECTION",
        title: "3. Identificar el punto de origen (Paciente Cero)",
        description: "Localizar qué computadora o cuenta de usuario comenzó a modificar masivamente archivos en carpetas compartidas.",
        actionRequired: "Revisar los propietarios de los primeros archivos con extensión alterada.",
        isCritical: true,
      },
      {
        id: "ran-4",
        phase: "RECOVERY",
        title: "4. Validar integridad de copias de seguridad (Backups Offline)",
        description: "Verificar si las copias de seguridad aisladas (inmutables o desconectadas) no han sido alcanzadas.",
        actionRequired: "Conectar copias de respaldo únicamente a entornos limpios y validados.",
        isCritical: true,
      },
      {
        id: "ran-5",
        phase: "PREVENTION",
        title: "5. NUNCA pagar el rescate y contactar especialistas",
        description: "El pago no garantiza la recuperación y financia organizaciones criminales.",
        actionRequired: "Consultar la base de datos de descifradores públicos en 'No More Ransom' (nomoreransom.org).",
        isCritical: false,
      },
    ],
  },
  WEBSITE_TAMPERING: {
    type: "WEBSITE_TAMPERING",
    title: "Página Web Alterada o Infectada (Defacement / Inyección)",
    shortDescription: "Contenido no autorizado en la web, redirecciones maliciosas o alertas de Google Safe Browsing.",
    severity: "HIGH",
    estimatedTime: "45 minutos",
    steps: [
      {
        id: "web-1",
        phase: "RESPONSE",
        title: "1. Poner el sitio en modo mantenimiento temporal",
        description: "Evitar que clientes continúen visitando la página infectada o se contagien de malware.",
        actionRequired: "Publicar una página estática simple de mantenimiento 503.",
        isCritical: true,
      },
      {
        id: "web-2",
        phase: "RESPONSE",
        title: "2. Cambiar todas las credenciales de administración y FTP/SSH",
        description: "Revocar accesos a cPanel, WordPress, base de datos y llaves SSH.",
        actionRequired: "Cambiar contraseñas de hosting y base de datos inmediatamente.",
        isCritical: true,
      },
      {
        id: "web-3",
        phase: "DETECTION",
        title: "3. Inspeccionar archivos modificados recientemente en el servidor",
        description: "Localizar web shells (archivos .php o .js extraños subidos por atacantes).",
        actionRequired: "Ejecutar búsqueda de archivos modificados en las últimas 72 horas.",
        isCritical: true,
      },
      {
        id: "web-4",
        phase: "RECOVERY",
        title: "4. Restaurar copia de seguridad limpia anterior al ataque",
        description: "Recuperar la versión íntegra de los archivos y la base de datos.",
        actionRequired: "Restaurar backup y aplicar de inmediato todas las actualizaciones de plugins/CMS.",
        isCritical: true,
      },
      {
        id: "web-5",
        phase: "PREVENTION",
        title: "5. Solicitar reconsideración en Google Search Console",
        description: "Remover la advertencia roja de 'Sitio engañoso' una vez saneado el sitio.",
        actionRequired: "Enviar solicitud de revisión en Google Search Console > Problemas de seguridad.",
        isCritical: false,
      },
    ],
  },
  CREDENTIAL_LEAK: {
    type: "CREDENTIAL_LEAK",
    title: "Contraseña Filtrada en Internet o Breach Público",
    shortDescription: "Detección de contraseñas de la empresa circulando en bases de datos de filtraciones.",
    severity: "MEDIUM",
    estimatedTime: "15 minutos",
    steps: [
      {
        id: "cre-1",
        phase: "RESPONSE",
        title: "1. Forzar cambio de contraseña en todos los servicios que la reutilicen",
        description: "Si la misma clave se usaba en el correo corporativo, banco o hosting, cambiarla en todos.",
        actionRequired: "Crear una contraseña única en un gestor de contraseñas (1Password, Bitwarden).",
        isCritical: true,
      },
      {
        id: "cre-2",
        phase: "PREVENTION",
        title: "2. Activar autenticación multifactor (MFA)",
        description: "Incluso con la contraseña expuesta, el atacante no podrá ingresar sin el segundo factor.",
        actionRequired: "Exigir MFA en las cuentas principales de la empresa.",
        isCritical: true,
      },
      {
        id: "cre-3",
        phase: "DETECTION",
        title: "3. Comprobar registros de auditoría de inicio de sesión",
        description: "Revisar si hubo intentos de acceso exitosos con la contraseña antigua.",
        actionRequired: "Examinar el log de accesos para descartar intrusiones pasadas.",
        isCritical: false,
      },
    ],
  },
  SUSPICIOUS_ACTIVITY: {
    type: "SUSPICIOUS_ACTIVITY",
    title: "Actividad Anómala o Tráfico Inusual Detectado",
    shortDescription: "Comportamiento imprevisto en servidores, saturación inexplicable o alertas de seguridad.",
    severity: "MEDIUM",
    estimatedTime: "30 minutos",
    steps: [
      {
        id: "sus-1",
        phase: "DETECTION",
        title: "1. Identificar el activo y puerto afectado",
        description: "Correr un escaneo en CYBERCHECK para verificar si hay servicios o puertos expuestos recientemente.",
        actionRequired: "Lanzar un análisis defensivo completo del dominio afectado en el dashboard.",
        isCritical: true,
      },
      {
        id: "sus-2",
        phase: "DETECTION",
        title: "2. Revisar consumo de recursos y procesos activos",
        description: "Descartar presencia de mineros de criptomonedas ocultos en el servidor.",
        actionRequired: "Ejecutar comando `top` o el Administrador de Tareas para monitorear CPU y memoria.",
        isCritical: false,
      },
      {
        id: "sus-3",
        phase: "RESPONSE",
        title: "3. Bloquear direcciones IP de origen en el Firewall / WAF",
        description: "Mitigar escaneos agresivos o ataques de denegación de servicio.",
        actionRequired: "Crear reglas de bloqueo geográfico o IP en Cloudflare / Firewall perimetral.",
        isCritical: true,
      },
      {
        id: "sus-4",
        phase: "RECOVERY",
        title: "4. Documentar el evento y actualizar la línea base de seguridad",
        description: "Registrar el incidente en el historial de CYBERCHECK para análisis comparativo.",
        actionRequired: "Marcar el incidente como contenido y generar el reporte correspondiente.",
        isCritical: false,
      },
    ],
  },
};
