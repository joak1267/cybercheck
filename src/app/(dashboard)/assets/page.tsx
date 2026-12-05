"use client";

import React, { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { useCybercheck } from "@/lib/CybercheckContext";
import { useToast } from "@/components/ui/Toast";
import {
  Globe,
  Plus,
  Shield,
  ShieldCheck,
  Server,
  Layers,
  Search,
  Trash2,
  ExternalLink,
  Copy,
  Check,
  Radio,
  FileCode,
  Mail,
  AlertTriangle,
  RefreshCw,
  Eye,
  SlidersHorizontal,
} from "lucide-react";
import {
  Button,
  Badge,
  Card,
  Input,
  Dialog,
  Drawer,
  Tabs,
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  ConfirmDialog,
  EmptyState,
} from "@/components/ui";

interface SubdomainMock {
  subdomain: string;
  ip: string;
  ports: number[];
  sslStatus: "VALID" | "WARNING" | "EXPIRED";
  httpStatus: number;
}

const MOCK_SUBDOMAINS: Record<string, SubdomainMock[]> = {
  "andina-distribucion.com": [
    { subdomain: "api.andina-distribucion.com", ip: "104.21.45.101", ports: [443], sslStatus: "VALID", httpStatus: 200 },
    { subdomain: "portal.andina-distribucion.com", ip: "172.67.182.20", ports: [80, 443], sslStatus: "VALID", httpStatus: 200 },
    { subdomain: "mail.andina-distribucion.com", ip: "190.191.240.15", ports: [25, 465, 993], sslStatus: "WARNING", httpStatus: 403 },
  ],
  "portal.andina-distribucion.com": [
    { subdomain: "auth.portal.andina-distribucion.com", ip: "172.67.182.20", ports: [443], sslStatus: "VALID", httpStatus: 200 },
  ],
};

export default function AssetsPage() {
  const { assets, addAsset, deleteAsset, runSecurityScan, isScanning } = useCybercheck();
  const { success, info } = useToast();

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEnv, setSelectedEnv] = useState<string>("TODOS");

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newDomain, setNewDomain] = useState("");
  const [newEnv, setNewEnv] = useState<"Producción" | "Staging" | "Desarrollo">("Producción");
  const [verificationTab, setVerificationTab] = useState("dns");
  const [isAdding, setIsAdding] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  // Subdomain Drawer states
  const [drawerAsset, setDrawerAsset] = useState<any | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Delete Confirm Dialog states
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [verifyingAssetId, setVerifyingAssetId] = useState<string | null>(null);

  const handleVerifyDns = async (assetId: string, domain: string) => {
    setVerifyingAssetId(assetId);
    try {
      const res = await fetch(`/api/assets/${assetId}/verify`, { method: "POST" });
      const data = await res.json();
      if (res.ok && data.verified) {
        success("Dominio verificado vía DNS TXT", `${domain} autorizado correctamente.`);
      } else {
        info(
          "Registro DNS TXT pendiente",
          data.expectedRecord
            ? `Agregá el registro TXT: ${data.expectedRecord}`
            : data.reason || data.error || "No se encontró el registro TXT todavía."
        );
      }
    } catch {
      info("Error de verificación", `No se pudo consultar el DNS TXT de ${domain}.`);
    } finally {
      setVerifyingAssetId(null);
    }
  };

  // Filtered assets
  const filteredAssets = assets.filter((asset) => {
    const matchesSearch = asset.domain.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesEnv = selectedEnv === "TODOS" || asset.environment.toUpperCase() === selectedEnv.toUpperCase();
    return matchesSearch && matchesEnv;
  });

  const totalSubdomains = assets.reduce((acc, curr) => acc + (curr.subdomainsCount || 1), 0);
  const avgScore = assets.length > 0 ? Math.round(assets.reduce((acc, curr) => acc + curr.score, 0) / assets.length) : 100;

  // Verification token
  const verificationToken = "cybercheck-verification=cc_prod_89f2a0b3c5e8";

  const handleCopyToken = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    success("Copiado al portapapeles", text);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDomain.trim()) return;

    setIsAdding(true);
    const added = await addAsset(newDomain, newEnv);
    setIsAdding(false);

    if (added) {
      setNewDomain("");
      setIsAddModalOpen(false);
    }
  };

  const openSubdomains = (asset: any) => {
    setDrawerAsset(asset);
    setIsDrawerOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      deleteAsset(deleteTargetId);
      setDeleteTargetId(null);
    }
  };

  return (
    <>
      <Header />

      <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 max-w-7xl mx-auto w-full">
        {/* Page Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <Globe className="h-3.5 w-3.5" />
              <span>SUPERFICIE DE ATAQUE Y ACTIVOS DIGITALES</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Activos y Dominios Autorizados
            </h1>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Registrá y verificá la propiedad de los dominios corporativos. CYBERCHECK monitorea continuamente DNS, subdominios expuestos, certificados SSL/TLS y cabeceras perimetrales.
            </p>
          </div>

          <Button
            onClick={() => setIsAddModalOpen(true)}
            variant="primary"
            size="md"
            leftIcon={<Plus className="h-4 w-4" />}
          >
            REGISTRAR ACTIVO
          </Button>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>TOTAL DOMINIOS</span>
              <Globe className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">{assets.length}</div>
            <span className="text-[11px] text-slate-500 font-mono">100% bajo supervisión</span>
          </Card>

          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>ESTADO AUTORIZACIÓN</span>
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {assets.filter((a) => a.status === "VERIFIED").length}/{assets.length}
            </div>
            <span className="text-[11px] text-emerald-500/80 font-mono">Propiedad verificada</span>
          </Card>

          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>SUBDOMINIOS ACTIVOS</span>
              <Layers className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white">{totalSubdomains}</div>
            <span className="text-[11px] text-slate-500 font-mono">Mapeo DNS automático</span>
          </Card>

          <Card className="p-4 bg-[#090e1a]/90">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span>POSTURA PROMEDIO</span>
              <Radio className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-cyan-400">{avgScore}/100</div>
            <span className="text-[11px] text-cyan-500/80 font-mono">Riesgo Bajo-Moderado</span>
          </Card>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0a0f1d] border border-slate-800 p-3 rounded-xl">
          <div className="w-full sm:w-80">
            <Input
              type="text"
              placeholder="Buscar por dominio o subdominio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Tabs
              variant="pills"
              tabs={[
                { id: "TODOS", label: "Todos", badge: assets.length },
                { id: "PRODUCCIÓN", label: "Producción" },
                { id: "STAGING", label: "Staging" },
                { id: "DESARROLLO", label: "Dev" },
              ]}
              activeTab={selectedEnv}
              onChange={setSelectedEnv}
            />
          </div>
        </div>

        {/* Assets Table */}
        {filteredAssets.length === 0 ? (
          <EmptyState
            icon={<Globe className="h-6 w-6" />}
            title="No se encontraron activos"
            description="No hay dominios que coincidan con la búsqueda o filtro seleccionado."
            actionLabel="Registrar nuevo activo"
            onAction={() => setIsAddModalOpen(true)}
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dominio / Activo</TableHead>
                <TableHead>Entorno</TableHead>
                <TableHead>Verificación</TableHead>
                <TableHead>Score Postura</TableHead>
                <TableHead>Subdominios</TableHead>
                <TableHead>Último Análisis</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssets.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                        <Globe className="h-4 w-4" />
                      </div>
                      <div>
                        <a
                          href={`https://${asset.domain}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold text-white hover:text-cyan-400 flex items-center gap-1 font-mono transition-colors"
                        >
                          <span>{asset.domain}</span>
                          <ExternalLink className="h-3 w-3 text-slate-500" />
                        </a>
                        <span className="text-[10px] text-slate-500 font-mono">
                          ID: {asset.id}
                        </span>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={
                        asset.environment === "Producción"
                          ? "cyan"
                          : asset.environment === "Staging"
                          ? "warning"
                          : "outline"
                      }
                    >
                      {asset.environment}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <Badge variant={asset.status === "VERIFIED" ? "success" : "warning"}>
                      <ShieldCheck className="h-3 w-3 mr-1" />
                      {asset.status === "VERIFIED" ? "AUTORIZADO" : "PENDIENTE"}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            asset.score >= 80
                              ? "bg-emerald-400"
                              : asset.score >= 60
                              ? "bg-amber-400"
                              : "bg-rose-500"
                          }`}
                          style={{ width: `${asset.score}%` }}
                        />
                      </div>
                      <span className="font-mono font-bold text-white">{asset.score}/100</span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <button
                      onClick={() => openSubdomains(asset)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#070c16] hover:bg-slate-800 border border-slate-800 text-xs font-mono text-cyan-400 transition-colors"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>{asset.subdomainsCount || 1} detectados</span>
                    </button>
                  </TableCell>

                  <TableCell>
                    <span className="font-mono text-xs text-slate-400">{asset.lastScanned}</span>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleVerifyDns(asset.id, asset.domain)}
                        disabled={verifyingAssetId === asset.id}
                        title="Verificar propiedad vía DNS TXT"
                        aria-label={`Verificar DNS TXT de ${asset.domain}`}
                      >
                        <ShieldCheck className={`h-3.5 w-3.5 text-emerald-400 ${verifyingAssetId === asset.id ? "animate-pulse" : ""}`} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openSubdomains(asset)}
                        title="Ver detalle de subdominios"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={runSecurityScan}
                        disabled={isScanning}
                        title="Escanear ahora"
                      >
                        <RefreshCw className={`h-3.5 w-3.5 ${isScanning ? "animate-spin" : ""}`} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteTargetId(asset.id)}
                        className="text-rose-400 hover:bg-rose-950/40"
                        title="Eliminar activo"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </main>

      {/* ADD ASSET MODAL */}
      <Dialog
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Registrar Activo Digital"
        description="Añadí un nuevo dominio o subdominio corporativo para iniciar el monitoreo perimetral."
        maxWidth="lg"
      >
        <form onSubmit={handleAddSubmit} className="space-y-5">
          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1.5">
              NOMBRE DE DOMINIO O HOSTNAME *
            </label>
            <Input
              type="text"
              placeholder="ej: miempresa.com o portal.miempresa.com"
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              required
              autoFocus
              leftIcon={<Globe className="h-4 w-4" />}
            />
            <p className="text-[11px] text-slate-500 font-mono mt-1">
              Ingresá el dominio raíz (FQDN) sin prefijos como https://
            </p>
          </div>

          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1.5">
              ENTORNO OPERACIONAL
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["Producción", "Staging", "Desarrollo"] as const).map((env) => (
                <button
                  type="button"
                  key={env}
                  onClick={() => setNewEnv(env)}
                  className={`p-2.5 rounded-lg border text-xs font-mono font-medium text-center transition-all ${
                    newEnv === env
                      ? "border-cyan-500 bg-cyan-500/15 text-cyan-300 font-bold"
                      : "border-slate-800 bg-[#060a14] text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  {env}
                </button>
              ))}
            </div>
          </div>

          {/* Verification Method Section */}
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <label className="text-xs font-mono text-slate-300 block">
              MÉTODO DE VERIFICACIÓN DE PROPIEDAD
            </label>
            <Tabs
              variant="pills"
              tabs={[
                { id: "dns", label: "Registro DNS TXT", icon: <Server className="h-3.5 w-3.5" /> },
                { id: "meta", label: "Meta Tag HTML", icon: <FileCode className="h-3.5 w-3.5" /> },
                { id: "email", label: "Email Corporativo", icon: <Mail className="h-3.5 w-3.5" /> },
              ]}
              activeTab={verificationTab}
              onChange={setVerificationTab}
            />

            {verificationTab === "dns" && (
              <div className="bg-[#050811] border border-slate-800 p-4 rounded-xl space-y-3 text-xs font-mono">
                <p className="text-slate-400 leading-relaxed">
                  Creá un registro <strong className="text-slate-200">TXT</strong> en el panel de control de tu proveedor DNS (Cloudflare, cPanel, Route53, DonWeb, etc.):
                </p>
                <div className="bg-[#03060d] border border-slate-850 p-3 rounded-lg flex items-center justify-between gap-2">
                  <span className="text-cyan-400 break-all select-all">{verificationToken}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyToken(verificationToken)}
                    className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                  >
                    {copiedText ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
                <p className="text-[11px] text-slate-500">
                  Host: <code className="text-slate-400">@</code> o <code className="text-slate-400">_cybercheck-challenge</code>
                </p>
              </div>
            )}

            {verificationTab === "meta" && (
              <div className="bg-[#050811] border border-slate-800 p-4 rounded-xl space-y-3 text-xs font-mono">
                <p className="text-slate-400 leading-relaxed">
                  Pegá la siguiente etiqueta HTML dentro de la sección <code className="text-cyan-400">&lt;head&gt;</code> de la página principal:
                </p>
                <div className="bg-[#03060d] border border-slate-850 p-3 rounded-lg flex items-center justify-between gap-2">
                  <span className="text-cyan-400 break-all text-[11px] select-all">
                    {`<meta name="cybercheck-site-verification" content="cc_prod_89f2a0b3c5e8" />`}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyToken('<meta name="cybercheck-site-verification" content="cc_prod_89f2a0b3c5e8" />')
                    }
                    className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                  >
                    {copiedText ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            {verificationTab === "email" && (
              <div className="bg-[#050811] border border-slate-800 p-4 rounded-xl space-y-2 text-xs font-mono">
                <p className="text-slate-400">
                  Enviaremos un enlace de autorización criptográfica a las casillas administrativas:
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-1">
                  <li>admin@{newDomain.trim() || "tudominio.com"}</li>
                  <li>security@{newDomain.trim() || "tudominio.com"}</li>
                  <li>hostmaster@{newDomain.trim() || "tudominio.com"}</li>
                </ul>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsAddModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={isAdding}
              disabled={!newDomain.trim()}
            >
              Verificar y Monitorear
            </Button>
          </div>
        </form>
      </Dialog>

      {/* SUBDOMAINS DRAWER */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={drawerAsset?.domain || "Subdominios del Activo"}
        subtitle={`Inventario cartográfico de subdominios descubiertos (${
          MOCK_SUBDOMAINS[drawerAsset?.domain]?.length || 1
        } hosts)`}
        width="xl"
      >
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-[#0a0f1d] border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Postura perimetral:</span>
              <span className="text-cyan-400 font-bold">{drawerAsset?.score || 80}/100</span>
            </div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Entorno:</span>
              <Badge variant="cyan">{drawerAsset?.environment || "Producción"}</Badge>
            </div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Última auditoría:</span>
              <span className="text-slate-300">{drawerAsset?.lastScanned || "Hoy"}</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                HOSTS ASOCIADOS AL DOMINIO
              </h4>
              <span className="text-[11px] font-mono text-cyan-400">Enumeración pasiva</span>
            </div>

            <div className="space-y-2.5">
              {(
                MOCK_SUBDOMAINS[drawerAsset?.domain] || [
                  {
                    subdomain: drawerAsset?.domain || "app.dominio.com",
                    ip: "104.21.45.101",
                    ports: [80, 443],
                    sslStatus: "VALID",
                    httpStatus: 200,
                  },
                ]
              ).map((sub, idx) => (
                <div
                  key={idx}
                  className="bg-[#0b1120] border border-slate-800 p-3.5 rounded-xl space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-mono text-white flex items-center gap-1.5">
                      <Server className="h-3.5 w-3.5 text-cyan-400" />
                      {sub.subdomain}
                    </span>
                    <Badge variant={sub.sslStatus === "VALID" ? "success" : "warning"}>
                      SSL {sub.sslStatus}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400 border-t border-slate-800/80 pt-2">
                    <span>
                      IP: <strong className="text-slate-300">{sub.ip}</strong>
                    </span>
                    <span>•</span>
                    <span>
                      HTTP: <strong className="text-emerald-400">{sub.httpStatus} OK</strong>
                    </span>
                    <span>•</span>
                    <span>
                      Puertos abiertos:{" "}
                      {sub.ports.map((p) => (
                        <code
                          key={p}
                          className="mr-1 bg-slate-800 text-cyan-300 px-1.5 py-0.5 rounded text-[10px]"
                        >
                          :{p}
                        </code>
                      ))}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDrawerOpen(false)}
            >
              Cerrar
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setIsDrawerOpen(false);
                runSecurityScan();
              }}
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            >
              Escanear este activo
            </Button>
          </div>
        </div>
      </Drawer>

      {/* CONFIRM DELETE DIALOG */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleConfirmDelete}
        title="¿Remover activo del monitoreo?"
        description="Esta acción eliminará el dominio y todo su historial de análisis, vulnerabilidades y métricas de seguridad defensiva asociadas."
        confirmLabel="Eliminar Definitivamente"
        cancelLabel="Cancelar"
        isDestructive={true}
      />
    </>
  );
}
