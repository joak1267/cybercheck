export interface TranslatedFinding {
  code: string;
  category: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
  title: string;
  humanSummary: string;     // ¿QUÉ PASA?
  businessImpact: string;   // ¿POR QUÉ IMPORTA?
  riskDetails: string;      // ¿QUÉ RIESGO EXISTE?
  remediation: string;      // ¿CÓMO LO CORRIJO?
  priority: "Inmediata (Hoy)" | "Crítica (24 horas)" | "Alta (7 días)" | "Media (30 días)" | "Recomendado";
  providerGuides: {
    cloudflare?: string;
    googleWorkspace?: string;
    microsoft365?: string;
    cpanel?: string;
    general?: string;
  };
}

const KNOWLEDGE_BASE: Record<string, Omit<TranslatedFinding, "code">> = {
  DMARC_MISSING: {
    category: "EMAIL_SECURITY",
    severity: "CRITICAL",
    title: "Ausencia de política DMARC contra suplantación de identidad",
    humanSummary: "Cualquier persona en el mundo puede enviar correos electrónicos falsos usando tu dominio exacto (@tuempresa.com) y llegar a la bandeja de entrada de tus clientes.",
    businessImpact: "Un ciberdelincuente puede hacerse pasar por el director o el área de facturación de tu negocio para estafar a tus clientes enviando facturas con cuentas bancarias fraudulentas.",
    riskDetails: "Ataques de Business Email Compromise (BEC) y phishing masivo a nombre de tu marca sin que te enteres.",
    remediation: "Crear un registro TXT en tu proveedor DNS en el host `_dmarc.tudominio.com` con el valor `v=DMARC1; p=quarantine; rua=mailto:seguridad@tudominio.com`.",
    priority: "Inmediata (Hoy)",
    providerGuides: {
      cloudflare: "Entrá en Cloudflare > DNS > Records > Add record > Tipo: TXT > Name: _dmarc > Content: v=DMARC1; p=quarantine; rua=mailto:seguridad@tudominio.com",
      googleWorkspace: "En la consola de Google Admin > Apps > Google Workspace > Gmail > Autenticar correo > Configurar DMARC con política de cuarentena.",
      microsoft365: "En el Centro de administración de Microsoft 365 > Seguridad > Políticas > Antiphishing > Configurar DMARC.",
      cpanel: "En cPanel > Zone Editor > Administrar > Agregar registro TXT para `_dmarc` con la política recomendada.",
    },
  },
  DMARC_POLICY_NONE: {
    category: "EMAIL_SECURITY",
    severity: "HIGH",
    title: "Política DMARC pasiva (modo solo monitoreo)",
    humanSummary: "Tu dominio tiene configurado DMARC pero en modo 'none', lo que significa que solo observa y no bloquea ningún correo fraudulento.",
    businessImpact: "Los correos falsos enviados a nombre de tu empresa siguen llegando a las bandejas de entrada sin ser bloqueados ni enviados a spam.",
    riskDetails: "Falsa sensación de seguridad: estás recopilando métricas pero los atacantes aún pueden suplantar a tus empleados.",
    remediation: "Evolucionar la directiva `p=none` a `p=quarantine` o `p=reject` en el registro TXT de `_dmarc`.",
    priority: "Crítica (24 horas)",
    providerGuides: {
      cloudflare: "Edita el registro TXT de `_dmarc` y cambia `p=none` por `p=quarantine; pct=100`.",
      general: "Modifica el registro TXT _dmarc para aplicar cuarentena estricta.",
    },
  },
  SPF_MISSING: {
    category: "EMAIL_SECURITY",
    severity: "HIGH",
    title: "Falta de registro SPF (Sender Policy Framework)",
    humanSummary: "Los servidores de correo de destino no tienen forma de saber qué servidores están autorizados a despachar emails oficiales de tu negocio.",
    businessImpact: "Tus correos legítimos pueden terminar en la carpeta de Spam de tus clientes, y terceros pueden enviar correos no autorizados.",
    riskDetails: "Pérdida de entregabilidad comercial y vulnerabilidad ante spam y falsificación de remitente.",
    remediation: "Publicar un registro TXT en la raíz del dominio declarando los servidores de correo legítimos (ej. Google, M365 o tu hosting).",
    priority: "Crítica (24 horas)",
    providerGuides: {
      googleWorkspace: "Añadir registro TXT en la raíz: `v=spf1 include:_spf.google.com ~all`",
      microsoft365: "Añadir registro TXT en la raíz: `v=spf1 include:spf.protection.outlook.com -all`",
      cpanel: "Ir a 'Email Deliverability' en cPanel y hacer clic en 'Install Suggested SPF Record'.",
    },
  },
  SPF_PERMISSIVE_ALL: {
    category: "EMAIL_SECURITY",
    severity: "HIGH",
    title: "Registro SPF con directiva permisiva (+all)",
    humanSummary: "Tu registro SPF termina en `+all`, autorizando explícitamente a cualquier servidor de internet a enviar correos en tu nombre.",
    businessImpact: "Invalida por completo el propósito de SPF; cualquier spammer o atacante pasa la verificación SPF exitosamente.",
    riskDetails: "Suplantación de identidad sin ninguna advertencia de seguridad en Outlook, Gmail o Yahoo.",
    remediation: "Reemplazar `+all` por `-all` (rechazo estricto) o `~all` (softfail) al final de tu registro TXT de SPF.",
    priority: "Inmediata (Hoy)",
    providerGuides: {
      general: "Edita el registro DNS TXT de spf y cambia `+all` por `~all` o `-all`.",
    },
  },
  SSL_EXPIRED: {
    category: "SSL_TLS",
    severity: "CRITICAL",
    title: "Certificado de seguridad SSL/TLS vencido",
    humanSummary: "El certificado digital que cifra las conexiones a tu sitio web ha expirado. Los navegadores muestran una pantalla roja de advertencia.",
    businessImpact: "Los clientes no pueden ingresar a tu tienda o web; Google penaliza el posicionamiento y la confianza comercial se destruye al instante.",
    riskDetails: "Exposición de contraseñas y datos confidenciales transmitidos en texto plano o intercepción activa (Man-in-the-Middle).",
    remediation: "Renovar inmediatamente el certificado SSL con tu proveedor de hosting o activar renovación automática mediante Let's Encrypt o Cloudflare.",
    priority: "Inmediata (Hoy)",
    providerGuides: {
      cloudflare: "En Cloudflare > SSL/TLS > Edge Certificates > Asegúrate de que el modo esté en 'Full (strict)' y 'Universal SSL' activo.",
      cpanel: "En cPanel > SSL/TLS Status > Seleccionar dominio > Hacer clic en 'Run AutoSSL'.",
    },
  },
  SSL_EXPIRING_URGENT: {
    category: "SSL_TLS",
    severity: "HIGH",
    title: "Certificado SSL vence en menos de dos semanas",
    humanSummary: "A tu certificado digital le quedan muy pocos días de validez antes de dejar de funcionar.",
    businessImpact: "Si no se renueva a tiempo, tu sitio dejará de ser accesible para clientes y visitantes en cuestión de días.",
    riskDetails: "Caída inminente del servicio web y bloqueo por parte de los navegadores.",
    remediation: "Verificar por qué falló el proceso de renovación automática y forzar la renovación con tu entidad certificadora.",
    priority: "Alta (7 días)",
    providerGuides: {
      cpanel: "Verifica en cPanel > SSL/TLS si la renovación automática de AutoSSL está bloqueada por algún registro DNS.",
    },
  },
  HSTS_MISSING: {
    category: "SECURITY_HEADERS",
    severity: "HIGH",
    title: "Ausencia de protección HSTS (HTTP Strict Transport Security)",
    humanSummary: "Tu servidor permite que los usuarios intenten conectarse primero por la versión desprotegida HTTP antes de pasar a HTTPS.",
    businessImpact: "Un atacante conectado a la misma red Wi-Fi que tu cliente (cafetería, hotel, aeropuerto) puede degradar la conexión y espiar su navegación.",
    riskDetails: "Ataques de SSL Striping e intercepción de datos bancarios o contraseñas en tránsito.",
    remediation: "Configurar la cabecera HTTP: `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` en el servidor web.",
    priority: "Alta (7 días)",
    providerGuides: {
      cloudflare: "En Cloudflare > SSL/TLS > Edge Certificates > Activar 'HSTS' con max-age de al menos 6 meses y 'Always Use HTTPS'.",
      general: "En Nginx: `add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;`",
    },
  },
  X_FRAME_OPTIONS_MISSING: {
    category: "SECURITY_HEADERS",
    severity: "MEDIUM",
    title: "Falta de protección contra Clickjacking (X-Frame-Options)",
    humanSummary: "Tu página web puede ser insertada en un marco invisible dentro de otro sitio web malicioso.",
    businessImpact: "Un atacante puede engañar a tus clientes para que hagan clic en botones de compra o confirmación sin que lo noten (Clickjacking).",
    riskDetails: "Manipulación de la interfaz y acciones no autorizadas del usuario.",
    remediation: "Agregar la cabecera HTTP `X-Frame-Options: SAMEORIGIN` o `DENY` en la configuración del servidor web o CDN.",
    priority: "Media (30 días)",
    providerGuides: {
      general: "En Apache (.htaccess): `Header always set X-Frame-Options \"SAMEORIGIN\"` / En Nginx: `add_header X-Frame-Options SAMEORIGIN;`",
    },
  },
  CSP_MISSING: {
    category: "SECURITY_HEADERS",
    severity: "MEDIUM",
    title: "Falta de política de seguridad de contenido (CSP)",
    humanSummary: "El navegador no tiene restricciones sobre desde dónde se pueden cargar códigos JavaScript o imágenes en tu web.",
    businessImpact: "Si un atacante logra inyectar un script (Cross-Site Scripting / XSS), el navegador de tus clientes lo ejecutará sin rechazo.",
    riskDetails: "Robo de sesiones de usuarios y desfiguración (defacement) del sitio.",
    remediation: "Definir una cabecera `Content-Security-Policy` que declare fuentes de scripts confiables.",
    priority: "Media (30 días)",
    providerGuides: {
      general: "Configurar una política CSP inicial: `Content-Security-Policy: default-src 'self'; script-src 'self' https://trusted.cdn.com;`",
    },
  },
  PORT_3306_EXPOSED: {
    category: "EXPOSURE",
    severity: "CRITICAL",
    title: "Base de datos MySQL expuesta directamente a Internet",
    humanSummary: "El puerto de tu base de datos principal está abierto y responde a solicitudes de cualquier equipo del mundo.",
    businessImpact: "Bots automatizados están intentando acceder por fuerza bruta las 24 horas. Si aciertan o explotan un fallo, descargarán toda la información de tus clientes.",
    riskDetails: "Filtración total de base de datos, ransomware y robo de propiedad intelectual.",
    remediation: "Cerrar inmediatamente el puerto 3306 en el firewall o restringir el acceso únicamente a la IP del servidor de aplicaciones mediante una regla de IP whitelisting.",
    priority: "Inmediata (Hoy)",
    providerGuides: {
      general: "En el firewall (UFW/AWS Security Group): Eliminar la regla que abre el puerto 3306 a `0.0.0.0/0`. Conectarse solo por VPN o SSH Tunnel.",
    },
  },
  PORT_5432_EXPOSED: {
    category: "EXPOSURE",
    severity: "CRITICAL",
    title: "Base de datos PostgreSQL expuesta directamente a Internet",
    humanSummary: "Tu base de datos PostgreSQL está accesible públicamente desde cualquier parte del mundo en el puerto estándar 5432.",
    businessImpact: "Peligro inminente de robo o secuestro de datos empresariales confidenciales.",
    riskDetails: "Ataques de fuerza bruta continuos y riesgo de exfiltración de registros de clientes.",
    remediation: "Configurar el firewall del servidor para bloquear el tráfico externo hacia el puerto 5432 y enlazar PostgreSQL a `127.0.0.1`.",
    priority: "Inmediata (Hoy)",
    providerGuides: {
      general: "En `postgresql.conf` cambiar `listen_addresses = 'localhost'` y aplicar reglas de firewall restrictivas.",
    },
  },
  PORT_6379_EXPOSED: {
    category: "EXPOSURE",
    severity: "CRITICAL",
    title: "Servidor Redis de memoria expuesto sin aislamiento",
    humanSummary: "Tu instancia Redis está abierta en Internet, frecuentemente sin autenticación robusta.",
    businessImpact: "Los atacantes pueden borrar todos los datos en caché, inyectar claves SSH en tu servidor y tomar control del equipo.",
    riskDetails: "Compromiso total del servidor e inyección de código malicioso remoto.",
    remediation: "Cerrar el puerto 6379 al tráfico público inmediatamente y habilitar autenticación con contraseña fuerte.",
    priority: "Inmediata (Hoy)",
    providerGuides: {
      general: "En `redis.conf`: configurar `bind 127.0.0.1` y verificar que el firewall bloquee el puerto hacia el exterior.",
    },
  },
  PORT_3389_EXPOSED: {
    category: "EXPOSURE",
    severity: "CRITICAL",
    title: "Escritorio Remoto (RDP) expuesto directamente a Internet",
    humanSummary: "El servicio de acceso remoto a servidores Windows está abierto al público.",
    businessImpact: "Es el vector #1 utilizado por bandas de cibercrimen para penetrar en redes de empresas e instalar ransomware.",
    riskDetails: "Secuestro de servidores y cifrado de archivos de la empresa.",
    remediation: "Desactivar la exposición directa de RDP a Internet; utilizar una VPN con autenticación de dos factores (MFA) para conectarse.",
    priority: "Inmediata (Hoy)",
    providerGuides: {
      general: "Cerrar el puerto 3389 en el router/firewall perimetral y exigir VPN corporativa.",
    },
  },
  SERVER_VERSION_DISCLOSURE: {
    category: "SECURITY_HEADERS",
    severity: "MEDIUM",
    title: "Divulgación de versiones de software de servidor",
    humanSummary: "Tu servidor web informa a cualquier visitante la versión exacta del software que ejecuta (ej. Apache 2.4.41 o PHP 7.4).",
    businessImpact: "Facilita enormemente la tarea de los atacantes, permitiéndoles buscar vulnerabilidades específicas para esa versión exacta sin esfuerzo.",
    riskDetails: "Ataques dirigidos a vulnerabilidades conocidas de versiones no actualizadas.",
    remediation: "Desactivar la emisión de tokens de versión en la cabecera Server del servidor web.",
    priority: "Media (30 días)",
    providerGuides: {
      general: "En Apache: `ServerTokens Prod` y `ServerSignature Off` / En Nginx: `server_tokens off;`",
    },
  },
};

export function translateFinding(
  code: string,
  fallbackTitle: string,
  fallbackSeverity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO",
  fallbackCategory: string,
  rawEvidence: string
): TranslatedFinding {
  const known = KNOWLEDGE_BASE[code];
  if (known) {
    return {
      code,
      ...known,
    };
  }

  // Fallback translation if finding is not in dictionary
  return {
    code,
    category: fallbackCategory,
    severity: fallbackSeverity,
    title: fallbackTitle,
    humanSummary: `Se detectó una anomalía en la configuración de ${fallbackCategory.toLowerCase().replace("_", " ")}: ${fallbackTitle}.`,
    businessImpact: "Las configuraciones débiles aumentan la superficie de exposición y facilitan vectores de ataque contra los activos del negocio.",
    riskDetails: `Evidencia técnica registrada: ${rawEvidence}`,
    remediation: "Revisar la configuración técnica del servicio y seguir las mejores prácticas del estándar de la industria.",
    priority: fallbackSeverity === "CRITICAL" ? "Inmediata (Hoy)" : fallbackSeverity === "HIGH" ? "Crítica (24 horas)" : "Recomendado",
    providerGuides: {
      general: "Ajustar la configuración de seguridad en el panel de control correspondiente.",
    },
  };
}
