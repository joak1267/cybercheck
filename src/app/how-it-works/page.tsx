"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Key,
  Globe,
  TrendingUp,
  FileCode,
  Bell,
  ArrowRight,
  CheckCircle2,
  Lock,
  Server,
  Zap,
} from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/Button";

const STEPS = [
  {
    number: "01",
    icon: Key,
    title: "Registro de la Organización y Espacio Aislado",
    subtitle: "Configuración inicial sin fricción",
    description:
      "Creás tu cuenta corporativa indicando el nombre de tu empresa y tu correo de trabajo. Inmediatamente se provisiona un espacio seguro y aislado (tenant) con control de acceso basado en roles.",
    details: [
      "Sin solicitud de datos de tarjeta de crédito",
      "Invitación opcional a miembros del equipo de TI o auditores",
      "Claves de cifrado generadas exclusivamente para tu organización",
    ],
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Verificación Criptográfica de Titularidad",
    subtitle: "Garantía legal y ética de propiedad del dominio",
    description:
      "Para asegurar que nadie audite infraestructura ajena, CYBERCHECK exige demostrar la titularidad del dominio principal mediante uno de tres métodos disponibles.",
    details: [
      "Método 1: Registro DNS TXT (ej: cybercheck-verification=cc_prod_...)",
      "Método 2: Metaetiqueta HTML en el head de tu página principal",
      "Método 3: Código de confirmación enviado a security@ o admin@ de tu dominio",
    ],
  },
  {
    number: "03",
    icon: Globe,
    title: "Auditoría Perimetral No Destructiva en 8 Fases",
    subtitle: "Inspección pasiva de alta precisión",
    description:
      "Nuestro motor inicia una inspección perimetral respetando estándares de consulta pública. No ejecutamos inyecciones SQL destructivas ni ataques de fuerza bruta que puedan degradar tu servicio.",
    details: [
      "Fase 1-2: Validación Anti-SSRF y resolución de registros DNS públicos",
      "Fase 3-4: Diagnóstico de certificados SSL/TLS y políticas SPF/DKIM/DMARC",
      "Fase 5-6: Cabeceras HTTP defensivas y detección de puertos expuestos",
      "Fase 7-8: Detección de fugas de versión y cálculo ponderado del Score",
    ],
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Revelación del Security Score y Top 3 Riesgos",
    subtitle: "Diagnóstico cuantificado de 0 a 100",
    description:
      "En menos de 60 segundos recibís un diagnóstico claro con tu puntuación de postura y el desglose de los 4 pilares defensivos, priorizando los 3 riesgos de mayor impacto financiero para resolver primero.",
    details: [
      "Puntuación base de 0 a 100 comprensible para gerentes e ingenieros",
      "Identificación exacta del impacto comercial de cada hallazgo",
      "Cálculo de delta de mejora tras resolver cada riesgo",
    ],
  },
  {
    number: "05",
    icon: FileCode,
    title: "Remediación Asistida según tu Proveedor",
    subtitle: "Soluciones exactas sin rodeos técnicos",
    description:
      "En lugar de decirte 'tu DMARC está mal configurado' y dejarte solo, CYBERCHECK te muestra la cadena exacta a copiar en tu panel de Cloudflare, cPanel, AWS Route 53 o Nginx.",
    details: [
      "Instrucciones paso a paso con botones de copia en un clic",
      "Guías específicas según la plataforma que utiliza tu empresa",
      "Verificación inmediata de corrección con re-escaneo puntual",
    ],
  },
  {
    number: "06",
    icon: Bell,
    title: "Supervisión Continua y Contención vCISO",
    subtitle: "Defensa proactiva las 24 horas del día",
    description:
      "Tu seguridad no se detiene en un reporte puntual. CYBERCHECK monitorea periódicamente tu perímetro, alertándote por correo ante certificados por vencer o cambios anómalos de DNS, y brindándote playbooks ante incidentes.",
    details: [
      "Alertas tempranas antes de que un fallo impacte a tus clientes",
      "6 Playbooks interactivos de respuesta rápida ante ransomware o phishing",
      "Registro de auditoría inmutable para demostrar diligencia debida",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <PublicNavbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Zap className="h-3.5 w-3.5" />
              <span>DEL REGISTRO AL CONTROL TOTAL EN 5 MINUTOS</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              ¿Cómo funciona CYBERCHECK?
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-sans">
              Un recorrido transparente, seguro y ético diseñado para proteger la continuidad de tu negocio sin dolores de cabeza técnicos.
            </p>
          </div>

          {/* Steps Timeline */}
          <div className="space-y-8">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="p-6 sm:p-8 rounded-2xl bg-[#080d19] border border-slate-800 flex flex-col md:flex-row gap-6 items-start relative hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-4 md:flex-col md:items-start shrink-0">
                    <span className="text-3xl sm:text-4xl font-black font-mono text-cyan-400">
                      {step.number}
                    </span>
                    <div className="h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="flex-1 space-y-3">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                        {step.subtitle}
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                        {step.title}
                      </h2>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {step.description}
                    </p>

                    <div className="space-y-1.5 pt-2">
                      {step.details.map((detail, dIdx) => (
                        <div
                          key={dIdx}
                          className="flex items-center gap-2 text-xs font-mono text-slate-300"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Safe Non-intrusive Guarantee Box */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#050b16] border border-cyan-500/30 space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
              <Lock className="h-4 w-4" />
              <span>GARANTÍA DE AUDITORÍA DEFENSIVA Y CERO IMPACTO OPERATIVO</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              CYBERCHECK fue construido bajo directivas de ethical security. Los escaneos son pasivos y utilizan exclusivamente consultas a registros públicos y encabezados estándar de red.
              <strong> En ningún momento se envían cargas útiles destructivas, inyecciones de código ni saturación de ancho de banda.</strong> Tu tienda web y servicios seguirán funcionando al 100% mientras se ejecuta la auditoría.
            </p>
          </div>

          {/* Bottom CTA */}
          <div className="text-center space-y-4 pt-4">
            <h3 className="text-xl font-bold text-white">
              ¿Listo para dar el primer paso?
            </h3>
            <div className="flex justify-center gap-3">
              <Link href="/auth/register">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Iniciar con el Paso 01 Gratis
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
