export interface PricingTier {
  id: "free" | "professional" | "business" | "enterprise";
  name: string;
  badge?: string;
  popular?: boolean;
  description: string;
  monthlyPrice: number | null; // null for custom
  annualPrice: number | null; // price per month when billed annually
  highlightedFeatures: string[];
  limits: {
    verifiedDomains: number | "Ilimitados";
    subdomainsPerDomain: number | "Ilimitados";
    scanFrequency: string;
    incidentPlaybooks: number | "Todos";
    dataRetentionDays: number;
    teamMembers: number | "Ilimitados";
    apiKeys: number | "Ilimitadas";
  };
  ctaText: string;
  ctaHref: string;
  ctaVariant: "outline" | "primary" | "secondary";
}

export interface ComparisonCategory {
  categoryName: string;
  features: {
    name: string;
    description?: string;
    free: boolean | string;
    professional: boolean | string;
    business: boolean | string;
    enterprise: boolean | string;
  }[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free Community",
    badge: "Para Explorar",
    popular: false,
    description: "Evaluación perimetral básica y puntual para comprobar la postura inicial de un dominio.",
    monthlyPrice: 0,
    annualPrice: 0,
    highlightedFeatures: [
      "1 dominio verificado con titularidad estricta",
      "Escaneo perimetral manual mensual",
      "Security Score general (0 - 100)",
      "Detección básica de caducidad SSL/TLS",
      "Verificación de registros SPF y DMARC",
      "Exportación en texto de hallazgos",
    ],
    limits: {
      verifiedDomains: 1,
      subdomainsPerDomain: 5,
      scanFrequency: "Manual mensual",
      incidentPlaybooks: 1,
      dataRetentionDays: 14,
      teamMembers: 1,
      apiKeys: 0,
    },
    ctaText: "Comenzar Gratis",
    ctaHref: "/auth/register?plan=free",
    ctaVariant: "outline",
  },
  {
    id: "professional",
    name: "Professional",
    badge: "Recomendado PyME",
    popular: true,
    description: "Para empresas y PyMEs que necesitan monitoreo continuo, protección de correo y respuesta a incidentes.",
    monthlyPrice: 49,
    annualPrice: 39,
    highlightedFeatures: [
      "Hasta 3 dominios verificados",
      "Escaneo perimetral automático semanal",
      "Analizador de Phishing y BEC ilimitado",
      "6 Playbooks de Contingencia con checklists",
      "Alertas automáticas por correo en tiempo real",
      "Guías de remediación según proveedor (Cloudflare, cPanel, Nginx)",
      "Soporte técnico estándar por ticket",
    ],
    limits: {
      verifiedDomains: 3,
      subdomainsPerDomain: 25,
      scanFrequency: "Semanal automático",
      incidentPlaybooks: 6,
      dataRetentionDays: 90,
      teamMembers: 3,
      apiKeys: 2,
    },
    ctaText: "Iniciar Prueba de 14 Días",
    ctaHref: "/auth/register?plan=professional",
    ctaVariant: "primary",
  },
  {
    id: "business",
    name: "Business",
    badge: "Más Potente",
    popular: false,
    description: "Supervisión avanzada, múltiples activos, integración en CI/CD y reportes ejecutivos vCISO periódicos.",
    monthlyPrice: 149,
    annualPrice: 119,
    highlightedFeatures: [
      "Hasta 10 dominios y subdominios ilimitados",
      "Escaneo perimetral diario continuo",
      "Generador de Reportes Ejecutivos vCISO en PDF",
      "API Keys para integración en CI/CD y webhooks",
      "Registro de auditoría inmutable exportable en CSV",
      "Gestión de equipo basada en roles (RBAC)",
      "SLA de soporte prioritario < 4 horas",
    ],
    limits: {
      verifiedDomains: 10,
      subdomainsPerDomain: "Ilimitados",
      scanFrequency: "Diario continuo",
      incidentPlaybooks: "Todos",
      dataRetentionDays: 365,
      teamMembers: 10,
      apiKeys: 10,
    },
    ctaText: "Comenzar Plan Business",
    ctaHref: "/auth/register?plan=business",
    ctaVariant: "outline",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Corporativo",
    popular: false,
    description: "Para organizaciones con infraestructura distribuida, requerimientos de cumplimiento y vCISO dedicado.",
    monthlyPrice: null,
    annualPrice: null,
    highlightedFeatures: [
      "Dominios y subdominios ilimitados",
      "Escaneo perimetral continuo en tiempo real",
      "Single Sign-On (SSO / SAML / Okta / Azure AD)",
      "Asignación de vCISO dedicado mensual",
      "Aislamiento de infraestructura de escaneo dedicada",
      "Acuerdo de Nivel de Servicio (SLA 99.9%)",
      "Capacitaciones personalizadas para el equipo",
    ],
    limits: {
      verifiedDomains: "Ilimitados",
      subdomainsPerDomain: "Ilimitados",
      scanFrequency: "Tiempo real / A demanda",
      incidentPlaybooks: "Todos",
      dataRetentionDays: 730,
      teamMembers: "Ilimitados",
      apiKeys: "Ilimitadas",
    },
    ctaText: "Contactar a Ventas",
    ctaHref: "/contact?subject=enterprise",
    ctaVariant: "secondary",
  },
];

export const COMPARISON_CATEGORIES: ComparisonCategory[] = [
  {
    categoryName: "Perímetro y Supervisión de Activos",
    features: [
      {
        name: "Dominios verificados incluidos",
        description: "Dominios con titularidad validada criptográficamente",
        free: "1 dominio",
        professional: "3 dominios",
        business: "10 dominios",
        enterprise: "Ilimitados",
      },
      {
        name: "Subdominios detectados",
        description: "Detección de registros A, CNAME y subdominios expuestos",
        free: "Hasta 5",
        professional: "Hasta 25",
        business: "Ilimitados",
        enterprise: "Ilimitados",
      },
      {
        name: "Frecuencia de escaneo",
        description: "Periodicidad de la auditoría perimetral no invasiva",
        free: "Manual mensual",
        professional: "Semanal automático",
        business: "Diario continuo",
        enterprise: "Tiempo real / A demanda",
      },
      {
        name: "Validación de titularidad DNS / Meta / Email",
        description: "Garantiza que sólo audites activos de tu propiedad",
        free: true,
        professional: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Inspección de certificados SSL/TLS y caducidad",
        free: true,
        professional: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Auditoría de cabeceras HTTP (HSTS, CSP, X-Frame)",
        free: true,
        professional: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Detección de puertos y servicios expuestos",
        free: "Básico (80/443)",
        professional: "Estándar (Top 20 puertos)",
        business: "Completo (Top 100 puertos)",
        enterprise: "Personalizado",
      },
    ],
  },
  {
    categoryName: "Seguridad de Correo y Phishing",
    features: [
      {
        name: "Diagnóstico SPF, DKIM y DMARC",
        description: "Verificación de políticas contra suplantación de identidad",
        free: "Solo SPF/DMARC",
        professional: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Analizador de Phishing y BEC por IA/Heurística",
        description: "Inspección de remitente, enlaces ocultos y urgencia financiera",
        free: "5 análisis/mes",
        professional: "Ilimitado",
        business: "Ilimitado",
        enterprise: "Ilimitado + Reglas a medida",
      },
      {
        name: "Detección de spoofing de dominio",
        free: false,
        professional: true,
        business: true,
        enterprise: true,
      },
    ],
  },
  {
    categoryName: "Respuesta a Incidentes y Remediación",
    features: [
      {
        name: "Guías de mitigación específicas por proveedor",
        description: "Pasos exactos para Cloudflare, AWS, Nginx, Apache, cPanel",
        free: "Básicas",
        professional: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Playbooks de Contingencia vCISO",
        description: "Protocolos guiados de contención ante brechas y ransomware",
        free: "1 playbook",
        professional: "6 playbooks",
        business: "Todos los playbooks",
        enterprise: "Playbooks a medida",
      },
      {
        name: "Medidor de contención de incidentes en vivo",
        free: false,
        professional: true,
        business: true,
        enterprise: true,
      },
    ],
  },
  {
    categoryName: "Reportes, Auditoría e Integraciones",
    features: [
      {
        name: "Reporte Ejecutivo vCISO en PDF",
        description: "Documento ejecutivo diseñado para gerencia y juntas directivas",
        free: false,
        professional: "Mensual",
        business: "Ilimitado a demanda",
        enterprise: "Ilimitado + Co-branding",
      },
      {
        name: "Registro de auditoría inmutable",
        description: "Historial de accesos, modificaciones y eventos de seguridad",
        free: "14 días",
        professional: "90 días",
        business: "365 días",
        enterprise: "730 días",
      },
      {
        name: "Exportación a CSV / JSON",
        free: false,
        professional: true,
        business: true,
        enterprise: true,
      },
      {
        name: "API REST y Webhooks",
        free: false,
        professional: "2 tokens",
        business: "10 tokens",
        enterprise: "Ilimitados",
      },
      {
        name: "Single Sign-On (SSO / SAML)",
        free: false,
        professional: false,
        business: false,
        enterprise: true,
      },
    ],
  },
  {
    categoryName: "Soporte y Garantías",
    features: [
      {
        name: "Canal de soporte",
        free: "Comunidad / Docs",
        professional: "Email y Ticket",
        business: "Prioritario 24/7",
        enterprise: "Canal Slack / WhatsApp + vCISO",
      },
      {
        name: "Tiempo de primera respuesta (SLA)",
        free: "Mejor esfuerzo",
        professional: "< 24 horas",
        business: "< 4 horas",
        enterprise: "< 1 hora garantizado",
      },
      {
        name: "Garantía de disponibilidad (SLA)",
        free: "99.0%",
        professional: "99.5%",
        business: "99.9%",
        enterprise: "99.95% con crédito",
      },
    ],
  },
];
