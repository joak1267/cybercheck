"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { useToast } from "@/components/ui/Toast";
import {
  Settings,
  Shield,
  Key,
  Users,
  Bell,
  CheckCircle2,
  Lock,
  Building,
  CreditCard,
  Plus,
  Trash2,
  Copy,
  Check,
  Eye,
  EyeOff,
  AlertTriangle,
  RefreshCw,
  Mail,
  ShieldAlert,
  Save,
} from "lucide-react";
import {
  Button,
  Badge,
  Card,
  Input,
  Dialog,
  Tabs,
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  ConfirmDialog,
} from "@/components/ui";

interface Member {
  id: string;
  name: string;
  email: string;
  role: "OWNER" | "SECURITY_ADMIN" | "AUDITOR_READONLY";
  status: "ACTIVE" | "PENDING";
  lastLogin: string;
}

interface ApiKeyItem {
  id: string;
  name: string;
  keyMasked: string;
  created: string;
  lastUsed: string;
}

const INITIAL_MEMBERS: Member[] = [
  {
    id: "m-1",
    name: "Martín Quiroga",
    email: "admin@cybercheck.local",
    role: "OWNER",
    status: "ACTIVE",
    lastLogin: "Hoy, 10:35 hs",
  },
  {
    id: "m-2",
    name: "Valeria Gómez",
    email: "valeria@andina-distribucion.com",
    role: "SECURITY_ADMIN",
    status: "ACTIVE",
    lastLogin: "Ayer, 16:10 hs",
  },
  {
    id: "m-3",
    name: "Esteban Rossi",
    email: "erossi@estudio-contable.com",
    role: "AUDITOR_READONLY",
    status: "PENDING",
    lastLogin: "Invitación enviada",
  },
];

const INITIAL_KEYS: ApiKeyItem[] = [
  {
    id: "k-1",
    name: "CI/CD Pipeline Security Gate",
    keyMasked: "cc_live_98a7********************42f1",
    created: "01/09/2026",
    lastUsed: "Hoy, 09:42 hs",
  },
  {
    id: "k-2",
    name: "Webhook Notificaciones Slack",
    keyMasked: "cc_live_31e4********************b890",
    created: "15/08/2026",
    lastUsed: "Ayer, 18:30 hs",
  },
];

export default function SettingsPage() {
  const { success, info, warning } = useToast();
  const [activeTab, setActiveTab] = useState("general");

  // General Settings Form States
  const [orgName, setOrgName] = useState("Distribuidora Andina SRL");
  const [orgSlug, setOrgSlug] = useState("distribuidora-andina");
  const [alertEmail, setAlertEmail] = useState("admin@cybercheck.local");
  const [timezone, setTimezone] = useState("America/Argentina/Buenos_Aires (GMT-3)");

  // Members State
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<Member["role"]>("SECURITY_ADMIN");

  // Security Policy States
  const [requireMFA, setRequireMFA] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("12");
  const [ipRestrictions, setIpRestrictions] = useState(false);

  // API Keys State
  const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>(INITIAL_KEYS);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);

  // Billing Modal
  const [isBillingModalOpen, setIsBillingModalOpen] = useState(false);

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    success("Configuración guardada", "Los datos de la organización fueron actualizados.");
  };

  const handleInviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    const newMember: Member = {
      id: `m-${Date.now()}`,
      name: inviteName.trim() || inviteEmail.split("@")[0],
      email: inviteEmail.trim(),
      role: inviteRole,
      status: "PENDING",
      lastLogin: "Invitación pendiente",
    };

    setMembers((prev) => [...prev, newMember]);
    setIsInviteModalOpen(false);
    setInviteName("");
    setInviteEmail("");
    success("Invitación enviada", `Se envió un email de activación a ${newMember.email}`);
  };

  const handleCreateApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const generated = `cc_live_${Math.random().toString(36).substring(2, 10)}${Math.random().toString(36).substring(2, 10)}`;
    setGeneratedKey(generated);

    const newItem: ApiKeyItem = {
      id: `k-${Date.now()}`,
      name: newKeyName.trim(),
      keyMasked: `${generated.substring(0, 11)}********************${generated.substring(generated.length - 4)}`,
      created: "Hoy",
      lastUsed: "Nunca",
    };

    setApiKeys((prev) => [newItem, ...prev]);
    setNewKeyName("");
  };

  const handleDeleteApiKey = (id: string) => {
    setApiKeys((prev) => prev.filter((k) => k.id !== id));
    info("Clave revocada", "El token ya no podrá autenticar llamadas API.");
  };

  return (
    <>
      <Header />

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 max-w-6xl mx-auto w-full">
        {/* Page Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <Settings className="h-3.5 w-3.5" />
              <span>GOBERNANZA, IDENTIDAD Y PARÁMETROS DEL SISTEMA</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Ajustes de Organización y Seguridad
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Administrá los privilegios de tu equipo, las políticas de autenticación de doble factor, las claves de integración programática y la suscripción corporativa.
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs
          tabs={[
            { id: "general", label: "General & Organización", icon: <Building className="h-4 w-4" /> },
            { id: "rbac", label: "Equipo y Roles (RBAC)", icon: <Users className="h-4 w-4" />, badge: members.length },
            { id: "security", label: "Seguridad & MFA", icon: <Shield className="h-4 w-4" /> },
            { id: "api", label: "Claves API & Webhooks", icon: <Key className="h-4 w-4" />, badge: apiKeys.length },
            { id: "billing", label: "Facturación & Plan", icon: <CreditCard className="h-4 w-4" /> },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {/* TAB 1: GENERAL */}
        {activeTab === "general" && (
          <form onSubmit={handleSaveGeneral} className="space-y-6">
            <Card className="p-6 space-y-5 bg-[#090d18]/90">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white font-mono">
                  INFORMACIÓN INSTITUCIONAL DE LA ORGANIZACIÓN
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Nombre comercial registrado en los reportes de auditoría y facturas.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">
                    RAZÓN SOCIAL / EMPRESA
                  </label>
                  <Input
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">
                    SLUG / IDENTIFICADOR
                  </label>
                  <Input
                    type="text"
                    value={orgSlug}
                    onChange={(e) => setOrgSlug(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">
                    EMAIL PRINCIPAL DE SEGURIDAD
                  </label>
                  <Input
                    type="email"
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    required
                    leftIcon={<Mail className="h-4 w-4" />}
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 block mb-1.5">
                    ZONA HORARIA PREDETERMINADA
                  </label>
                  <Input
                    type="text"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex justify-end pt-3 border-t border-slate-800">
                <Button type="submit" variant="primary" size="sm" leftIcon={<Save className="h-4 w-4" />}>
                  Guardar Cambios
                </Button>
              </div>
            </Card>
          </form>
        )}

        {/* TAB 2: RBAC USERS */}
        {activeTab === "rbac" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#090d18] border border-slate-800 p-4 rounded-xl">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  MIEMBROS DE LA ORGANIZACIÓN Y PRIVILEGIOS
                </h3>
                <p className="text-xs text-slate-400">
                  Control estricto de acceso basado en roles (Role-Based Access Control).
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsInviteModalOpen(true)}
                leftIcon={<Plus className="h-4 w-4" />}
              >
                Invitar Miembro
              </Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre / Usuario</TableHead>
                  <TableHead>Correo Electrónico</TableHead>
                  <TableHead>Rol Asignado</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Último Acceso</TableHead>
                  <TableHead className="text-right">Acción</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell>
                      <span className="font-bold text-white text-xs">{m.name}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-xs text-slate-300">{m.email}</span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          m.role === "OWNER"
                            ? "cyan"
                            : m.role === "SECURITY_ADMIN"
                            ? "warning"
                            : "outline"
                        }
                      >
                        {m.role === "OWNER"
                          ? "PROPIETARIO"
                          : m.role === "SECURITY_ADMIN"
                          ? "ADMIN SEGURIDAD"
                          : "AUDITOR SOLO LECTURA"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={m.status === "ACTIVE" ? "success" : "warning"}>
                        {m.status === "ACTIVE" ? "ACTIVO" : "PENDIENTE"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-xs text-slate-400">{m.lastLogin}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      {m.role !== "OWNER" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setMembers((prev) => prev.filter((item) => item.id !== m.id));
                            info("Miembro eliminado", `${m.email} fue desvinculado.`);
                          }}
                          className="text-rose-400 hover:bg-rose-950/30"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {/* TAB 3: SECURITY & MFA */}
        {activeTab === "security" && (
          <div className="space-y-4">
            <Card className="p-6 space-y-6 bg-[#090d18]/90">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white font-mono">
                  POLÍTICAS DE BLINDAJE DE CUENTAS
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Reglas de higiene digital aplicadas a todos los miembros de la empresa.
                </p>
              </div>

              <div className="space-y-4">
                {/* 2FA switch */}
                <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4 text-emerald-400" />
                      <span className="text-xs font-bold text-white font-mono">
                        Autenticación Multifactor Obligatoria (2FA / MFA)
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Exige un código temporal TOTP (Google Authenticator, Authy) para todo inicio de sesión.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRequireMFA(!requireMFA);
                      success("MFA actualizado", !requireMFA ? "MFA obligatorio activado." : "MFA opcional.");
                    }}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      requireMFA ? "bg-cyan-500" : "bg-slate-700"
                    }`}
                  >
                    <div
                      className={`h-4 w-4 rounded-full bg-slate-950 transition-transform absolute top-1 ${
                        requireMFA ? "left-7" : "left-1"
                      }`}
                    />
                  </button>
                </div>

                {/* Session Timeout */}
                <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <ShieldAlert className="h-4 w-4 text-cyan-400" />
                      <span className="text-xs font-bold text-white font-mono">
                        Expiración Automática de Sesión Inactiva
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Cierra la sesión automáticamente si no se detecta actividad del operador.
                    </p>
                  </div>

                  <select
                    value={sessionTimeout}
                    onChange={(e) => {
                      setSessionTimeout(e.target.value);
                      success("Tiempo de sesión modificado", `Expiración a las ${e.target.value} horas.`);
                    }}
                    className="bg-[#03060c] border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="4">4 horas</option>
                    <option value="8">8 horas</option>
                    <option value="12">12 horas</option>
                    <option value="24">24 horas</option>
                  </select>
                </div>

                {/* SSRF Protection Badge */}
                <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white font-mono block">
                      Protección Anti-SSRF (Server-Side Request Forgery)
                    </span>
                    <p className="text-xs text-slate-400 mt-1">
                      Filtro estricto que bloquea peticiones de escaneo a redes locales, loopback o IPs privadas RFC1918.
                    </p>
                  </div>
                  <Badge variant="success">BLINDADO Y ACTIVO</Badge>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* TAB 4: API KEYS */}
        {activeTab === "api" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#090d18] border border-slate-800 p-4 rounded-xl">
              <div>
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  CLAVES DE ACCESO PROGRAMÁTICO (API KEYS)
                </h3>
                <p className="text-xs text-slate-400">
                  Permite integrar CYBERCHECK con pipelines de despliegue, scripts de CI/CD o consolas SIEM.
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setGeneratedKey(null);
                  setIsApiKeyModalOpen(true);
                }}
                leftIcon={<Plus className="h-4 w-4" />}
              >
                Crear Nueva API Key
              </Button>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre / Descripción</TableHead>
                  <TableHead>Token Enmascarado</TableHead>
                  <TableHead>Fecha de Creación</TableHead>
                  <TableHead>Última Consulta</TableHead>
                  <TableHead className="text-right">Acción</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apiKeys.map((k) => (
                  <TableRow key={k.id}>
                    <TableCell>
                      <span className="font-bold text-white text-xs">{k.name}</span>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs font-mono text-cyan-400 bg-[#03060c] px-2 py-0.5 rounded border border-slate-850">
                        {k.keyMasked}
                      </code>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-xs text-slate-400">{k.created}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-xs text-slate-300">{k.lastUsed}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteApiKey(k.id)}
                        className="text-rose-400 hover:bg-rose-950/30"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {/* TAB 5: BILLING */}
        {activeTab === "billing" && (
          <div className="space-y-6">
            <Card className="p-6 space-y-6 bg-[#090d18]/90">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block">
                    PLAN COMERCIAL VIGENTE
                  </span>
                  <h3 className="text-xl font-black text-white font-mono">
                    CYBERCHECK PROFESSIONAL
                  </h3>
                  <p className="text-xs text-slate-400">
                    Capacidad para hasta 5 dominios y monitoreo continuo 24/7.
                  </p>
                </div>

                <Badge variant="cyan" size="md">
                  ACTIVO - RENOVACIÓN ANUAL
                </Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 space-y-1">
                  <span className="text-slate-500 uppercase text-[10px] block">DOMINIOS EN USO:</span>
                  <span className="text-xl font-bold text-white">2 / 5 activos</span>
                </div>
                <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 space-y-1">
                  <span className="text-slate-500 uppercase text-[10px] block">PRÓXIMA FACTURACIÓN:</span>
                  <span className="text-xl font-bold text-slate-200">12/10/2026</span>
                </div>
                <div className="p-4 rounded-xl bg-[#060a14] border border-slate-800 space-y-1">
                  <span className="text-slate-500 uppercase text-[10px] block">MÉTODO DE PAGO:</span>
                  <span className="text-xl font-bold text-emerald-400">•••• 8921</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsBillingModalOpen(true)}
                >
                  Actualizar Plan / Más Dominios
                </Button>
              </div>
            </Card>
          </div>
        )}
      </main>

      {/* INVITE MEMBER MODAL */}
      <Dialog
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        title="Invitar Colaborador a la Organización"
        description="El usuario recibirá un correo con el enlace de acceso seguro a la plataforma."
        maxWidth="md"
      >
        <form onSubmit={handleInviteMember} className="space-y-4">
          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1.5">
              NOMBRE COMPLETO
            </label>
            <Input
              type="text"
              placeholder="ej: Lucas Benítez"
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1.5">
              CORREO ELECTRÓNICO CORPORATIVO *
            </label>
            <Input
              type="email"
              placeholder="lucas@miempresa.com"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              required
              leftIcon={<Mail className="h-4 w-4" />}
            />
          </div>

          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1.5">
              ROL Y PRIVILEGIOS ASIGNADOS
            </label>
            <div className="space-y-2">
              {[
                { id: "SECURITY_ADMIN", label: "Administrador de Seguridad", desc: "Puede ejecutar escaneos, resolver vulnerabilidades y registrar activos." },
                { id: "AUDITOR_READONLY", label: "Auditor Solo Lectura", desc: "Puede consultar dashboards y descargar reportes ejecutivos." },
              ].map((r) => (
                <label
                  key={r.id}
                  className={`p-3 rounded-xl border block cursor-pointer transition-all ${
                    inviteRole === r.id
                      ? "border-cyan-500 bg-cyan-500/10 text-white"
                      : "border-slate-800 bg-[#060a14] text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="role"
                      checked={inviteRole === r.id}
                      onChange={() => setInviteRole(r.id as any)}
                      className="text-cyan-500"
                    />
                    <span className="text-xs font-bold font-mono">{r.label}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 pl-5">{r.desc}</p>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsInviteModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={!inviteEmail.trim()}
            >
              Enviar Invitación
            </Button>
          </div>
        </form>
      </Dialog>

      {/* CREATE API KEY MODAL */}
      <Dialog
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        title="Crear Nueva Clave API (Token)"
        description="Generá un secreto para interactuar de forma programática con la API de CYBERCHECK."
        maxWidth="md"
      >
        {!generatedKey ? (
          <form onSubmit={handleCreateApiKey} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-slate-300 block mb-1.5">
                NOMBRE DESCRIPTIVO DEL TOKEN
              </label>
              <Input
                type="text"
                placeholder="ej: GitHub Actions Deploy Scanner"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsApiKeyModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={!newKeyName.trim()}
              >
                Generar Clave
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs font-mono text-amber-300 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                Copiá esta clave ahora. Por motivos de seguridad, no volverá a ser mostrada completa.
              </span>
            </div>

            <div className="bg-[#03060c] border border-slate-850 p-3 rounded-lg flex items-center justify-between gap-2">
              <code className="text-cyan-400 text-xs font-mono break-all select-all">
                {generatedKey}
              </code>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(generatedKey);
                  success("Copiado al portapapeles", generatedKey);
                }}
                leftIcon={<Copy className="h-3.5 w-3.5" />}
              >
                Copiar
              </Button>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-800">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsApiKeyModalOpen(false)}
              >
                He guardado la clave
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* BILLING UPGRADE MODAL */}
      <Dialog
        isOpen={isBillingModalOpen}
        onClose={() => setIsBillingModalOpen(false)}
        title="Planes y Capacidad de Monitoreo"
        description="Elegí el plan que mejor se adapte al volumen de activos digitales de tu empresa."
        maxWidth="lg"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl border border-cyan-500/50 bg-cyan-950/20 space-y-3">
            <Badge variant="cyan">PLAN ACTUAL</Badge>
            <h4 className="text-base font-bold font-mono text-white">Professional</h4>
            <div className="text-2xl font-black font-mono text-cyan-400">USD 49 / mes</div>
            <ul className="text-xs text-slate-300 space-y-1.5 font-mono">
              <li>✓ Hasta 5 dominios autorizados</li>
              <li>✓ Monitoreo diario 24/7</li>
              <li>✓ Analizador de phishing ilimitado</li>
              <li>✓ 6 Playbooks de incidentes vCISO</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl border border-slate-800 bg-[#060a14] space-y-3">
            <Badge variant="outline">ESCALABLE</Badge>
            <h4 className="text-base font-bold font-mono text-white">Enterprise / MSP</h4>
            <div className="text-2xl font-black font-mono text-slate-200">USD 149 / mes</div>
            <ul className="text-xs text-slate-400 space-y-1.5 font-mono">
              <li>✓ Dominios ilimitados</li>
              <li>✓ Monitoreo en tiempo real cada 6hs</li>
              <li>✓ Reportes personalizados con marca blanca</li>
              <li>✓ Soporte vCISO dedicado</li>
            </ul>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setIsBillingModalOpen(false);
                success("Solicitud enviada", "Un especialista vCISO te contactará para la migración.");
              }}
              className="w-full mt-2"
            >
              Contactar Especialista
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

