"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useToast } from "@/components/ui/Toast";

export interface FindingItem {
  id: string;
  code: string;
  category: "EMAIL_SECURITY" | "SSL_TLS" | "SECURITY_HEADERS" | "EXPOSURE" | "DNS";
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
  title: string;
  humanSummary: string;
  businessImpact: string;
  riskDetails: string;
  remediation: string;
  priority: string;
  scoreDeduction: number;
  status: "ACTIVE" | "RESOLVED" | "IGNORED";
  detectedAt: string;
  lastSeen: string;
  technicalData?: string;
  providerGuides?: Record<string, string>;
}

export interface AssetItem {
  id: string;
  domain: string;
  environment: "Producción" | "Staging" | "Desarrollo";
  status: "VERIFIED" | "PENDING" | "WARNING";
  score: number;
  subdomainsCount: number;
  verifiedAt: string;
  lastScanned: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "warning" | "info" | "critical" | "success";
  time: string;
  read: boolean;
}

export interface ActivityItem {
  id: string;
  time: string;
  user: string;
  action: string;
  resource: string;
  ip: string;
  status: "SUCCESS" | "WARNING" | "BLOCKED";
}

export interface ChecklistStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  actionText: string;
  href: string;
}

interface CybercheckContextType {
  // Score & Posture
  score: number;
  scoreDelta: number;
  lastScanTime: string;
  // Subscription & Plan
  plan: "FREE" | "PROFESSIONAL_TRIAL" | "PROFESSIONAL" | "BUSINESS" | "ENTERPRISE";
  setPlan: (plan: "FREE" | "PROFESSIONAL_TRIAL" | "PROFESSIONAL" | "BUSINESS" | "ENTERPRISE") => void;
  trialDaysRemaining: number;
  isUpgradeModalOpen: boolean;
  setIsUpgradeModalOpen: (open: boolean) => void;
  // Onboarding & Setup Checklist
  checklistSteps: ChecklistStep[];
  toggleChecklistStep: (id: string) => void;
  isChecklistDismissed: boolean;
  setIsChecklistDismissed: (dismissed: boolean) => void;
  // Assets
  assets: AssetItem[];
  currentAsset: AssetItem;
  addAsset: (domain: string, environment: "Producción" | "Staging" | "Desarrollo", description?: string) => Promise<boolean>;
  deleteAsset: (id: string) => void;
  // Findings
  findings: FindingItem[];
  resolveFinding: (id: string) => void;
  ignoreFinding: (id: string) => void;
  // Scan Simulation
  isScanModalOpen: boolean;
  setIsScanModalOpen: (open: boolean) => void;
  isScanning: boolean;
  scanStep: number;
  runSecurityScan: () => void;
  // Notifications
  notifications: NotificationItem[];
  unreadNotificationsCount: number;
  markAllNotificationsAsRead: () => void;
  // Activity
  activityLogs: ActivityItem[];
  // Incidents
  incidentProgress: Record<string, boolean>;
  toggleIncidentStep: (stepId: string) => void;
  incidentStatus: "OPEN" | "CONTAINED" | "RESOLVED";
  setIncidentStatus: (status: "OPEN" | "CONTAINED" | "RESOLVED") => void;
}

const CybercheckContext = createContext<CybercheckContextType | undefined>(undefined);

const INITIAL_FINDINGS: FindingItem[] = [
  {
    id: "f-1",
    code: "DMARC_POLICY_NONE",
    category: "EMAIL_SECURITY",
    severity: "HIGH",
    title: "Política DMARC en modo pasivo (p=none)",
    humanSummary: "Tu dominio tiene configurado DMARC pero en modo 'none', lo que significa que solo observa y no bloquea ningún correo fraudulento.",
    businessImpact: "Los correos falsos enviados a nombre de tu empresa siguen llegando a las bandejas de entrada sin ser bloqueados ni enviados a spam.",
    riskDetails: "Falsa sensación de seguridad: los atacantes aún pueden suplantar a tus empleados para enviar facturas falsas.",
    remediation: "Evolucionar la directiva p=none a p=quarantine o p=reject en el registro TXT de _dmarc.",
    priority: "Crítica (24 horas)",
    scoreDeduction: 12,
    status: "ACTIVE",
    detectedAt: "Hace 2 días",
    lastSeen: "Hoy, 09:42 hs",
    technicalData: '{"host":"_dmarc.andina-distribucion.com","rawRecord":"v=DMARC1; p=none; sp=none; rua=mailto:dmarc@andina.com"}',
    providerGuides: {
      Cloudflare: "Entrá en Cloudflare > DNS > Records > Edit TXT '_dmarc' y cambiá 'p=none' por 'p=quarantine; pct=100'.",
      GoogleWorkspace: "En Google Admin > Apps > Gmail > Autenticar correo > Establecer DMARC con política de cuarentena.",
      cPanel: "En Zone Editor de cPanel > Administrar > Editar el registro TXT de _dmarc con la política recomendada.",
    },
  },
  {
    id: "f-2",
    code: "HSTS_MISSING",
    category: "SECURITY_HEADERS",
    severity: "HIGH",
    title: "Ausencia de protección HSTS (HTTP Strict Transport Security)",
    humanSummary: "Tu servidor permite que los usuarios intenten conectarse primero por la versión desprotegida HTTP antes de pasar a HTTPS.",
    businessImpact: "Un atacante conectado a la misma red Wi-Fi que tu cliente (cafetería, hotel) puede degradar la conexión y espiar su navegación.",
    riskDetails: "Ataques de SSL Striping e intercepción de contraseñas en tránsito.",
    remediation: "Configurar la cabecera HTTP: Strict-Transport-Security: max-age=31536000; includeSubDomains en el servidor web.",
    priority: "Alta (7 días)",
    scoreDeduction: 12,
    status: "ACTIVE",
    detectedAt: "Hace 5 días",
    lastSeen: "Hoy, 09:42 hs",
    technicalData: '{"headerChecked":"strict-transport-security","status":404}',
    providerGuides: {
      Cloudflare: "En Cloudflare > SSL/TLS > Edge Certificates > Activar HSTS con max-age de 6 meses y 'Always Use HTTPS'.",
      Nginx: 'Agregar en el bloque server: add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;',
    },
  },
  {
    id: "f-3",
    code: "X_FRAME_OPTIONS_MISSING",
    category: "SECURITY_HEADERS",
    severity: "MEDIUM",
    title: "Falta de protección contra Clickjacking (X-Frame-Options)",
    humanSummary: "Tu página web puede ser insertada en un marco invisible dentro de otro sitio web malicioso.",
    businessImpact: "Un atacante puede engañar a tus clientes para que hagan clic en botones de compra o confirmación sin que lo noten.",
    riskDetails: "Manipulación de la interfaz gráfica y acciones no autorizadas del usuario.",
    remediation: "Agregar la cabecera HTTP X-Frame-Options: SAMEORIGIN en la configuración del servidor web o CDN.",
    priority: "Media (30 días)",
    scoreDeduction: 6,
    status: "ACTIVE",
    detectedAt: "Hace 1 semana",
    lastSeen: "Hoy, 09:42 hs",
    technicalData: '{"headerChecked":"x-frame-options","present":false}',
    providerGuides: {
      Apache: 'En el archivo .htaccess: Header always set X-Frame-Options "SAMEORIGIN"',
      Nginx: "En nginx.conf: add_header X-Frame-Options SAMEORIGIN;",
    },
  },
];

const INITIAL_ASSETS: AssetItem[] = [
  {
    id: "a-1",
    domain: "andina-distribucion.com",
    environment: "Producción",
    status: "VERIFIED",
    score: 76,
    subdomainsCount: 3,
    verifiedAt: "10/09/2026",
    lastScanned: "Hoy, 09:42 hs",
  },
  {
    id: "a-2",
    domain: "portal.andina-distribucion.com",
    environment: "Producción",
    status: "VERIFIED",
    score: 84,
    subdomainsCount: 1,
    verifiedAt: "11/09/2026",
    lastScanned: "Ayer, 18:20 hs",
  },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    title: "Vencimiento SSL próximo",
    message: "El certificado de portal.andina-distribucion.com expira en 28 días.",
    type: "warning",
    time: "Hace 15 min",
    read: false,
  },
  {
    id: "n-2",
    title: "Escaneo completado",
    message: "Auditoría perimetral completada con score 76/100.",
    type: "info",
    time: "Hace 2 horas",
    read: false,
  },
  {
    id: "n-3",
    title: "Incidente en curso",
    message: "Playbook 'Compromiso de Cuenta' al 50% de contención.",
    type: "critical",
    time: "Ayer",
    read: true,
  },
];

const INITIAL_LOGS: ActivityItem[] = [
  {
    id: "l-1",
    time: "Hoy, 10:35 hs",
    user: "admin@cybercheck.local",
    action: "SCAN_TRIGGERED",
    resource: "andina-distribucion.com",
    ip: "190.191.240.12",
    status: "SUCCESS",
  },
  {
    id: "l-2",
    time: "Hoy, 09:42 hs",
    user: "Sistema (Cron)",
    action: "CONTINUOUS_MONITORING_CHECK",
    resource: "Todos los activos",
    ip: "127.0.0.1",
    status: "SUCCESS",
  },
  {
    id: "l-3",
    time: "Ayer, 16:15 hs",
    user: "admin@cybercheck.local",
    action: "PLAYBOOK_STEP_COMPLETED",
    resource: "Incidente #1 (ato-2)",
    ip: "190.191.240.12",
    status: "SUCCESS",
  },
  {
    id: "l-4",
    time: "Hace 2 días",
    user: "admin@cybercheck.local",
    action: "USER_LOGIN_SUCCESS",
    resource: "Panel Web",
    ip: "190.191.240.12",
    status: "SUCCESS",
  },
];

const INITIAL_CHECKLIST_STEPS: ChecklistStep[] = [
  {
    id: "step-account",
    title: "Crear cuenta y espacio de trabajo",
    description: "Espacio de trabajo defensivo configurado y listo.",
    completed: true,
    actionText: "Completado",
    href: "/settings",
  },
  {
    id: "step-domain",
    title: "Verificar titularidad de dominio",
    description: "Dominio principal verificado criptográficamente por DNS.",
    completed: true,
    actionText: "Ver Activos",
    href: "/assets",
  },
  {
    id: "step-scan",
    title: "Ejecutar primer escaneo perimetral",
    description: "Línea base de postura y vulnerabilidades generada.",
    completed: true,
    actionText: "Ver Postura",
    href: "/dashboard",
  },
  {
    id: "step-team",
    title: "Invitar al equipo de TI o soporte",
    description: "Añadir miembros con roles de Auditor o Administrador.",
    completed: false,
    actionText: "Invitar Miembros",
    href: "/settings",
  },
  {
    id: "step-monitoring",
    title: "Configurar alertas y monitoreo continuo",
    description: "Activar avisos por email y periodicidad de escaneo.",
    completed: false,
    actionText: "Configurar",
    href: "/monitoring",
  },
  {
    id: "step-mfa",
    title: "Activar autenticación de dos factores (MFA)",
    description: "Proteger la cuenta administrativa con TOTP / App Authenticator.",
    completed: false,
    actionText: "Activar MFA",
    href: "/settings",
  },
];

export const CybercheckProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { success, info, warning } = useToast();

  const [score, setScore] = useState(76);
  const [scoreDelta, setScoreDelta] = useState(4);
  const [lastScanTime, setLastScanTime] = useState("Hoy, 09:42 hs");

  // Plan & Subscription
  const [plan, setPlan] = useState<"FREE" | "PROFESSIONAL_TRIAL" | "PROFESSIONAL" | "BUSINESS" | "ENTERPRISE">("PROFESSIONAL_TRIAL");
  const [trialDaysRemaining, setTrialDaysRemaining] = useState(12);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  // Setup Checklist
  const [checklistSteps, setChecklistSteps] = useState<ChecklistStep[]>(INITIAL_CHECKLIST_STEPS);
  const [isChecklistDismissed, setIsChecklistDismissed] = useState(false);

  const toggleChecklistStep = (id: string) => {
    setChecklistSteps((prev) =>
      prev.map((step) => {
        if (step.id === id) {
          const next = !step.completed;
          if (next) {
            success("Paso completado", `"${step.title}" ha sido marcado como completado.`);
          }
          return { ...step, completed: next };
        }
        return step;
      })
    );
  };

  const [assets, setAssets] = useState<AssetItem[]>(INITIAL_ASSETS);
  const [currentAsset, setCurrentAsset] = useState<AssetItem>(INITIAL_ASSETS[0]);
  const [findings, setFindings] = useState<FindingItem[]>(INITIAL_FINDINGS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [activityLogs, setActivityLogs] = useState<ActivityItem[]>(INITIAL_LOGS);

  // Scan Timeline State
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);

  // Incidents checklist
  const [incidentProgress, setIncidentProgress] = useState<Record<string, boolean>>({
    "ato-1": true,
    "ato-2": true,
    "ato-3": false,
    "ato-4": false,
  });
  const [incidentStatus, setIncidentStatus] = useState<"OPEN" | "CONTAINED" | "RESOLVED">("OPEN");

  // Resolve finding action
  const resolveFinding = (id: string) => {
    const finding = findings.find((f) => f.id === id);
    if (!finding || finding.status === "RESOLVED") return;

    setFindings((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: "RESOLVED" } : f))
    );

    // Increase score
    const newScore = Math.min(100, score + finding.scoreDeduction);
    setScore(newScore);
    setScoreDelta(finding.scoreDeduction);

    // Activity Log
    setActivityLogs((prev) => [
      {
        id: Math.random().toString(),
        time: "Hace un momento",
        user: "admin@cybercheck.local",
        action: "FINDING_RESOLVED",
        resource: `${finding.code} (${finding.title})`,
        ip: "190.191.240.12",
        status: "SUCCESS",
      },
      ...prev,
    ]);

    // Notification
    setNotifications((prev) => [
      {
        id: Math.random().toString(),
        title: "Vulnerabilidad corregida",
        message: `${finding.title} fue marcada como resuelta. +${finding.scoreDeduction} pts al Score.`,
        type: "success",
        time: "Ahora",
        read: false,
      },
      ...prev,
    ]);

    success("Vulnerabilidad resuelta", `Tu Security Score aumentó a ${newScore}/100.`);
  };

  // Ignore finding action
  const ignoreFinding = (id: string) => {
    const finding = findings.find((f) => f.id === id);
    if (!finding) return;

    setFindings((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: "IGNORED" } : f))
    );

    warning("Riesgo ignorado", `${finding.title} ha sido silenciada en el catálogo.`);
  };

  // Add Asset Action
  const addAsset = async (domain: string, environment: "Producción" | "Staging" | "Desarrollo", description?: string): Promise<boolean> => {
    const cleanDomain = domain.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (!cleanDomain) return false;

    // Check if duplicate
    if (assets.some((a) => a.domain === cleanDomain)) {
      warning("Activo duplicado", `El dominio ${cleanDomain} ya se encuentra registrado.`);
      return false;
    }

    const newAssetItem: AssetItem = {
      id: `a-${Date.now()}`,
      domain: cleanDomain,
      environment,
      status: "VERIFIED",
      score: 88,
      subdomainsCount: 1,
      verifiedAt: "Hoy",
      lastScanned: "Recién añadido",
    };

    setAssets((prev) => [newAssetItem, ...prev]);

    setActivityLogs((prev) => [
      {
        id: Math.random().toString(),
        time: "Hace un momento",
        user: "admin@cybercheck.local",
        action: "ASSET_CREATED",
        resource: cleanDomain,
        ip: "190.191.240.12",
        status: "SUCCESS",
      },
      ...prev,
    ]);

    success("Activo registrado", `Dominio ${cleanDomain} verificado con éxito.`);
    return true;
  };

  const deleteAsset = (id: string) => {
    const asset = assets.find((a) => a.id === id);
    if (!asset) return;
    setAssets((prev) => prev.filter((a) => a.id !== id));
    info("Activo eliminado", `${asset.domain} fue removido del monitoreo.`);
  };

  // Run Scan Simulation through 8-Step Timeline
  const runSecurityScan = () => {
    setIsScanModalOpen(true);
    setIsScanning(true);
    setScanStep(1);

    const stepIntervals = [
      { step: 2, delay: 900 },
      { step: 3, delay: 1800 },
      { step: 4, delay: 2700 },
      { step: 5, delay: 3600 },
      { step: 6, delay: 4500 },
      { step: 7, delay: 5400 },
      { step: 8, delay: 6300 },
    ];

    stepIntervals.forEach(({ step, delay }) => {
      setTimeout(() => {
        setScanStep(step);
      }, delay);
    });

    // Complete scan after 7.2 seconds
    setTimeout(() => {
      setIsScanning(false);
      setLastScanTime("Hace un instante");
      setScore(84); // Update score to favorable
      setScoreDelta(8);

      success("Escaneo completado", "La postura perimetral de andina-distribucion.com fue actualizada.");

      // Add activity log
      setActivityLogs((prev) => [
        {
          id: Math.random().toString(),
          time: "Hace un momento",
          user: "admin@cybercheck.local",
          action: "SECURITY_SCAN_COMPLETED",
          resource: "andina-distribucion.com (Score 84/100)",
          ip: "190.191.240.12",
          status: "SUCCESS",
        },
        ...prev,
      ]);
    }, 7200);
  };

  // Incident checklist toggle
  const toggleIncidentStep = (stepId: string) => {
    const current = !!incidentProgress[stepId];
    const updated = { ...incidentProgress, [stepId]: !current };
    setIncidentProgress(updated);

    const total = 4;
    const completed = Object.values(updated).filter(Boolean).length;
    if (completed === total) {
      setIncidentStatus("RESOLVED");
      success("Incidente contenido y resuelto", "Todos los pasos de contención fueron aplicados.");
    } else if (completed >= 2) {
      setIncidentStatus("CONTAINED");
    } else {
      setIncidentStatus("OPEN");
    }
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    info("Notificaciones leídas", "Todas las alertas fueron marcadas como vistas.");
  };

  return (
    <CybercheckContext.Provider
      value={{
        score,
        scoreDelta,
        lastScanTime,
        assets,
        currentAsset,
        addAsset,
        deleteAsset,
        findings,
        resolveFinding,
        ignoreFinding,
        isScanModalOpen,
        setIsScanModalOpen,
        isScanning,
        scanStep,
        runSecurityScan,
        // Plan & Subscription
        plan,
        setPlan,
        trialDaysRemaining,
        isUpgradeModalOpen,
        setIsUpgradeModalOpen,
        // Checklist
        checklistSteps,
        toggleChecklistStep,
        isChecklistDismissed,
        setIsChecklistDismissed,
        notifications,
        unreadNotificationsCount,
        markAllNotificationsAsRead,
        activityLogs,
        incidentProgress,
        toggleIncidentStep,
        incidentStatus,
        setIncidentStatus,
      }}
    >
      {children}
    </CybercheckContext.Provider>
  );
};

export const useCybercheck = () => {
  const context = useContext(CybercheckContext);
  if (!context) {
    throw new Error("useCybercheck must be used within a CybercheckProvider");
  }
  return context;
};
