const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("[Seed] Limpiando datos existentes...");
  await prisma.finding.deleteMany({});
  await prisma.scan.deleteMany({});
  await prisma.subdomain.deleteMany({});
  await prisma.asset.deleteMany({});
  await prisma.incident.deleteMany({});
  await prisma.phishingAnalysis.deleteMany({});
  await prisma.auditLog.deleteMany({});
  await prisma.userMembership.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.organization.deleteMany({});

  console.log("[Seed] Creando organización demo...");
  const org = await prisma.organization.create({
    data: {
      name: "Distribuidora Andina SRL",
      slug: "distribuidora-andina",
      plan: "PRO",
      maxDomains: 5,
    },
  });

  console.log("[Seed] Creando usuario demo (admin@cybercheck.local)...");
  const passwordHash = await bcrypt.hash("CyberCheck2026!", 10);
  const user = await prisma.user.create({
    data: {
      name: "Martín Quiroga (Gerente General)",
      email: "admin@cybercheck.local",
      passwordHash,
      systemRole: "USER",
    },
  });

  await prisma.userMembership.create({
    data: {
      userId: user.id,
      organizationId: org.id,
      role: "OWNER",
    },
  });

  console.log("[Seed] Creando activo de prueba (andina-distribucion.com)...");
  const asset = await prisma.asset.create({
    data: {
      organizationId: org.id,
      domain: "andina-distribucion.com",
      verified: true,
      verificationMethod: "TXT",
      status: "ACTIVE",
      lastScannedAt: new Date(),
    },
  });

  // Create Subdomains
  await prisma.subdomain.createMany({
    data: [
      {
        assetId: asset.id,
        subdomain: "www.andina-distribucion.com",
        ipAddress: "198.51.100.22",
        status: "ACTIVE",
        servicesDetected: JSON.stringify(["80/HTTP", "443/HTTPS"]),
      },
      {
        assetId: asset.id,
        subdomain: "mail.andina-distribucion.com",
        ipAddress: "198.51.100.25",
        status: "ACTIVE",
        servicesDetected: JSON.stringify(["25/SMTP", "993/IMAPS"]),
      },
      {
        assetId: asset.id,
        subdomain: "portal.andina-distribucion.com",
        ipAddress: "198.51.100.30",
        status: "ACTIVE",
        servicesDetected: JSON.stringify(["443/HTTPS", "8080/HTTP-Alt"]),
      },
    ],
  });

  console.log("[Seed] Creando escaneo histórico con Security Score 76/100...");
  const scan = await prisma.scan.create({
    data: {
      assetId: asset.id,
      status: "COMPLETED",
      score: 76,
      triggerType: "SCHEDULED",
      durationMs: 3420,
      createdAt: new Date(Date.now() - 3600 * 1000 * 24), // Ayer
    },
  });

  // Findings translated for PyME
  await prisma.finding.createMany({
    data: [
      {
        scanId: scan.id,
        category: "EMAIL_SECURITY",
        severity: "HIGH",
        code: "DMARC_POLICY_NONE",
        title: "Política DMARC en modo pasivo (p=none)",
        humanSummary: "Tu dominio tiene configurado DMARC pero en modo 'none', lo que significa que solo observa y no bloquea ningún correo fraudulento.",
        businessImpact: "Los correos falsos enviados a nombre de tu empresa siguen llegando a las bandejas de entrada sin ser bloqueados ni enviados a spam.",
        riskDetails: "Falsa sensación de seguridad: estás recopilando métricas pero los atacantes aún pueden suplantar a tus empleados.",
        remediation: "Evolucionar la directiva p=none a p=quarantine o p=reject en el registro TXT de _dmarc.",
        priority: "Crítica (24 horas)",
        scoreDeduction: 12,
        technicalData: JSON.stringify({ rawRecord: "v=DMARC1; p=none; sp=none; rua=mailto:dmarc@andina.com" }),
      },
      {
        scanId: scan.id,
        category: "SECURITY_HEADERS",
        severity: "HIGH",
        code: "HSTS_MISSING",
        title: "Ausencia de protección HSTS (HTTP Strict Transport Security)",
        humanSummary: "Tu servidor permite que los usuarios intenten conectarse primero por la versión desprotegida HTTP antes de pasar a HTTPS.",
        businessImpact: "Un atacante conectado a la misma red Wi-Fi que tu cliente (cafetería, hotel) puede degradar la conexión y espiar su navegación.",
        riskDetails: "Ataques de SSL Striping e intercepción de contraseñas en tránsito.",
        remediation: "Configurar la cabecera HTTP: Strict-Transport-Security: max-age=31536000; includeSubDomains en el servidor web.",
        priority: "Alta (7 días)",
        scoreDeduction: 12,
        technicalData: JSON.stringify({ headerChecked: "strict-transport-security", present: false }),
      },
      {
        scanId: scan.id,
        category: "SECURITY_HEADERS",
        severity: "MEDIUM",
        code: "X_FRAME_OPTIONS_MISSING",
        title: "Falta de protección contra Clickjacking (X-Frame-Options)",
        humanSummary: "Tu página web puede ser insertada en un marco invisible dentro de otro sitio web malicioso.",
        businessImpact: "Un atacante puede engañar a tus clientes para que hagan clic en botones de compra o confirmación sin que lo noten.",
        riskDetails: "Manipulación de la interfaz y acciones no autorizadas del usuario.",
        remediation: "Agregar la cabecera HTTP X-Frame-Options: SAMEORIGIN en la configuración del servidor web.",
        priority: "Media (30 días)",
        scoreDeduction: 6,
        technicalData: JSON.stringify({ headerChecked: "x-frame-options", present: false }),
      },
    ],
  });

  console.log("[Seed] Creando caso activo en Incident Center...");
  await prisma.incident.create({
    data: {
      organizationId: org.id,
      title: "Sospecha de acceso indebido a cuenta de facturación",
      playbookType: "ACCOUNT_TAKEOVER",
      status: "OPEN",
      currentPhase: "RESPONSE",
      checklistProgress: JSON.stringify({
        "ato-1": true, // Aislar sesiones
        "ato-2": true, // Cambiar contraseña
        "ato-3": false, // Activar MFA
        "ato-4": false, // Auditar reenvío
      }),
      notes: "El lunes 8 a las 14:30 se detectó un inicio de sesión desde una IP desconocida en Países Bajos.",
    },
  });

  console.log("[Seed] Creando análisis de phishing de muestra...");
  await prisma.phishingAnalysis.create({
    data: {
      organizationId: org.id,
      rawSnippetPreview: "URGENTE: Su cuenta bancaria ha sido bloqueada. Ingrese a http://banco-seguro-verificacion.xyz para confirmar sus datos...",
      riskScore: 95,
      riskLevel: "CRÍTICO",
      summaryExplanation: "Este mensaje presenta múltiples señales inequívocas compatibles con phishing, suplantación bancaria y solicitud de credenciales.",
      findingsJson: JSON.stringify([
        { type: "URGENCY", severity: "HIGH", evidence: "URGENTE: Su cuenta ha sido bloqueada", explanation: "Presión psicológica artificial" },
        { type: "SUSPICIOUS_URL", severity: "CRITICAL", evidence: "http://banco-seguro-verificacion.xyz", explanation: "Dominio .xyz sospechoso sin certificado SSL" },
        { type: "CREDENTIAL_THEFT", severity: "CRITICAL", evidence: "confirmar sus datos", explanation: "Petición de claves privadas" },
      ]),
    },
  });

  console.log("[Seed] Creando Audit Log inicial...");
  await prisma.auditLog.create({
    data: {
      organizationId: org.id,
      userId: user.id,
      action: "PLATFORM_INITIALIZED",
      ipAddress: "127.0.0.1",
      userAgent: "CyberCheck Initial Setup Agent",
      details: JSON.stringify({ message: "Plataforma inicializada con éxito y políticas vCISO activadas." }),
    },
  });

  console.log("[Seed] ¡Base de datos inicializada con éxito!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
