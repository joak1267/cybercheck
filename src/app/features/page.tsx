"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Mail,
  Lock,
  Globe,
  Terminal,
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Server,
  Zap,
  Layers,
  ChevronRight,
} from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const ENGINES = [
  {
    id: "email",
    icon: Mail,
    title: "Seguridad de Correo y Anti-Spoofing",
    subtitle: "SPF, DKIM y DMARC analizados al milímetro",
    description:
      "El correo electrónico es el vector número uno de ataque para PyMEs. CYBERCHECK audita tus registros DNS para verificar si cualquier impostor puede falsificar tu dominio y enviar facturas o solicitudes bancarias a tus clientes.",
    checks: [
      "Verificación de sintaxis y límites de búsqueda DNS en registros SPF (máximo 10 lookups)",
      "Comprobación de selectores y firmas criptográficas DKIM",
      "Validación de política DMARC: detección de modo 'none' (pasivo), 'quarantine' o 'reject' (estricto)",
      "Protección contra ataques de homografía y typosquatting en el dominio",
    ],
    businessValue:
      "Evita que tus correos legítimos sean catalogados como SPAM por Gmail/Outlook y detiene fraudes por suplantación de identidad (BEC).",
    sampleFinding: "DMARC en modo pasivo (p=none) -> Riesgo de spoofing no bloqueado.",
  },
  {
    id: "perimeter",
    icon: Globe,
    title: "Supervisión Perimetral y DNS",
    subtitle: "Mapeo pasivo de activos expuestos a internet",
    description:
      "Detectamos qué servidores, subdominios y direcciones IP públicas están asociadas a tu organización, identificando servicios olvidados o entornos de prueba que quedaron expuestos sin protección.",
    checks: [
      "Mapeo de registros DNS (A, AAAA, CNAME, MX, TXT, NS, CAA)",
      "Detección de subdominios huérfanos con riesgo de Subdomain Takeover",
      "Escaneo no intrusivo de los puertos web y de administración más atacados (80, 443, 21, 22, 3389, 8080)",
      "Detección de paneles de control expuestos (cPanel, phpMyAdmin, Portainer)",
    ],
    businessValue:
      "Visibilidad total sobre tu superficie de ataque externa para que no existan puertas traseras que tu equipo desconozca.",
    sampleFinding: "Puerto 8080 (servidor de desarrollo Tomcat) expuesto públicamente sin firewall.",
  },
  {
    id: "ssl",
    icon: Lock,
    title: "Criptografía SSL/TLS y Certificados",
    subtitle: "Auditoría de cifrado y prevención de caídas de web",
    description:
      "Un certificado SSL vencido o configurado con protocolos obsoletos (TLS 1.0/1.1) rompe la confianza de los clientes e interrumpe de inmediato las transacciones comerciales de tu negocio.",
    checks: [
      "Cálculo de días restantes de vigencia del certificado SSL/TLS con alertas preventivas (30, 15, 7 días)",
      "Verificación de la cadena de confianza y Autoridad Certificadora (CA)",
      "Inspección de compatibilidad con TLS 1.2 y TLS 1.3",
      "Detección de suites de cifrado débiles (RC4, 3DES, ciphers export)",
    ],
    businessValue:
      "Garantiza que tu e-commerce y tu portal web nunca muestren una advertencia roja de 'Sitio No Seguro' en el navegador.",
    sampleFinding: "Certificado SSL expira en menos de 14 días sin renovación automática activa.",
  },
  {
    id: "headers",
    icon: Terminal,
    title: "Encabezados HTTP Defensivos",
    subtitle: "Protección a nivel navegador para tus visitantes",
    description:
      "Las cabeceras HTTP de seguridad instruyen al navegador del usuario a bloquear ataques de clickjacking, robo de cookies y ejecución de scripts maliciosos (XSS).",
    checks: [
      "HSTS (Strict-Transport-Security) con directivas includeSubDomains y preload",
      "Content-Security-Policy (CSP) para mitigación de XSS e inyección de datos",
      "X-Frame-Options para prevenir ataques de Clickjacking y clonación en iframes",
      "X-Content-Type-Options: nosniff para impedir ataques MIME sniffing",
      "Referrer-Policy y Permissions-Policy para salvaguardar privacidad",
    ],
    businessValue:
      "Blindaje en el navegador del cliente para cumplir con exigencias de pasarelas de pago y normativas de privacidad.",
    sampleFinding: "Falta encabezado HSTS -> Las conexiones pueden ser degradadas a HTTP inseguro.",
  },
  {
    id: "phishing",
    icon: AlertOctagon,
    title: "Analizador de Phishing y BEC por IA",
    subtitle: "Detección heurística de correos fraudulentos",
    description:
      "Tus colaboradores reciben decenas de correos dudosos cada semana. Nuestro analizador permite pegar el encabezado o cuerpo de cualquier mensaje sospechoso para obtener un dictamen instantáneo de riesgo.",
    checks: [
      "Inspección de remitente visible vs. Return-Path y encabezados Received",
      "Detección de dominios homográficos visualmente similares (ej: arnzon.com en lugar de amazon.com)",
      "Análisis de lenguaje de urgencia financiera, solicitudes de cambio de CBU o transferencias urgentes",
      "Inspección de enlaces acortados y redirecciones maliciosas",
    ],
    businessValue:
      "Capacidad inmediata de consulta para tu personal administrativo, evitando transferencias bancarias a estafadores.",
    sampleFinding: "Remitente suplantado: simula ser AFIP pero el servidor emisor es un VPS en Rusia.",
  },
  {
    id: "playbooks",
    icon: ShieldCheck,
    title: "Playbooks de Contingencia vCISO",
    subtitle: "Guías paso a paso de contención ante brechas",
    description:
      "Cuando ocurre un incidente, el pánico y la improvisación agravan el daño financiero. CYBERCHECK provee protocolos interactivos con los pasos exactos de contención y remediación que aplicaría un Chief Information Security Officer profesional.",
    checks: [
      "Playbook de Contención de Ransomware en red local",
      "Playbook de Cuenta de Correo Ejecutiva Comprometida",
      "Playbook de Fuga de Credenciales o API Keys públicas",
      "Playbook de Ataque de Denegación de Servicio (DDoS)",
      "Playbook de Suplantación de Identidad y Clonación de Sitio Web",
      "Playbook de Certificado SSL Comprometido",
    ],
    businessValue:
      "Reduce el tiempo medio de respuesta y contención (MTTR), minimizando el impacto legal y económico de una brecha.",
    sampleFinding: "Checklist interactivo con medidor de porcentaje de contención en tiempo real.",
  },
];

export default function FeaturesPage() {
  const [selectedEngine, setSelectedEngine] = useState(ENGINES[0]);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <PublicNavbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Sparkles className="h-3.5 w-3.5" />
              <span>TECNOLOGÍA DEFENSIVA DE PRECISIÓN</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Capacidades y Motores de Auditoría
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-sans">
              Descubrí cómo CYBERCHECK analiza tu perímetro de forma completamente no invasiva, traduciendo indicadores de riesgo técnico en decisiones de negocio claras.
            </p>
          </div>

          {/* Interactive Deep Dive */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Nav Tabs */}
            <div className="lg:col-span-4 space-y-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block px-2 mb-2">
                MOTORES DEFENSIVOS (SELECCIONAR)
              </span>
              {ENGINES.map((engine) => {
                const isSelected = selectedEngine.id === engine.id;
                const Icon = engine.icon;
                return (
                  <button
                    key={engine.id}
                    onClick={() => setSelectedEngine(engine)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3 ${
                      isSelected
                        ? "bg-[#0c1424] border-cyan-500/60 shadow-lg shadow-cyan-950/40"
                        : "bg-[#080d19] border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <div
                      className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                          : "bg-slate-900 text-slate-500"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-xs font-bold truncate ${
                          isSelected ? "text-white" : "text-slate-300"
                        }`}
                      >
                        {engine.title}
                      </p>
                      <p className="text-[10px] font-mono text-slate-500 truncate">
                        {engine.subtitle}
                      </p>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isSelected ? "text-cyan-400 translate-x-1" : "text-slate-600"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Detailed View */}
            <div className="lg:col-span-8 bg-[#070c16] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <selectedEngine.icon className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedEngine.title}</h2>
                  <p className="text-xs font-mono text-cyan-400">{selectedEngine.subtitle}</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {selectedEngine.description}
              </p>

              {/* What We Check */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                  VERIFICACIONES TÉCNICAS EJECUTADAS
                </span>
                <div className="space-y-2">
                  {selectedEngine.checks.map((check, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-[#0a101d] border border-slate-800/80 flex items-start gap-2.5 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{check}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Value & Sample Finding */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800/80">
                <div className="p-4 rounded-xl bg-[#091122] border border-cyan-500/20 space-y-1">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold block">
                    VALOR PARA EL NEGOCIO
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {selectedEngine.businessValue}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 space-y-1">
                  <span className="text-[10px] font-mono text-rose-400 uppercase font-bold block">
                    EJEMPLO DE HALLAZGO TÍPICO
                  </span>
                  <p className="text-xs text-slate-300 font-mono">
                    {selectedEngine.sampleFinding}
                  </p>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <Link href="/how-it-works">
                  <span className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1">
                    Ver cómo se integra en los 6 pasos →
                  </span>
                </Link>

                <Link href="/auth/register">
                  <Button variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Auditar este motor en mi dominio
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Banner */}
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-cyan-950/40 via-[#070c16] to-indigo-950/40 p-8 text-center space-y-4">
            <h3 className="text-xl font-bold text-white">
              ¿Querés ver estos motores funcionando en tiempo real?
            </h3>
            <p className="text-xs text-slate-400 max-w-xl mx-auto">
              Probá la consola interactiva con datos demo o registrá tu empresa para recibir tu primer informe en 2 minutos.
            </p>
            <div className="flex justify-center gap-4 pt-2">
              <Link href="/dashboard">
                <Button variant="outline" size="md">
                  Ver Consola Demo
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Registrar mi Dominio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
