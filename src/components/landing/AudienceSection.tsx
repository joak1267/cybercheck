"use client";

import React from "react";
import { Building, ShoppingBag, Briefcase, Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";

const AUDIENCE_CARDS = [
  {
    icon: Building,
    title: "PyMEs y Distribuidoras",
    problem: "Proveedores y clientes reciben correos falsificados solicitando desvío de pagos y transferencias a cuentas ajenas.",
    detects: "Modo DMARC pasivo, SPF con errores de sintaxis y falta de registros de autenticación.",
    outcome: "Reputación protegida y bloqueo total de fraudes por suplantación de identidad (BEC).",
  },
  {
    icon: ShoppingBag,
    title: "Tiendas Online y E-Commerce",
    problem: "Certificados SSL/TLS vencen de imprevisto, los navegadores bloquean la web y se pierden ventas inmediatas.",
    detects: "Alertas preventivas 30 días antes del vencimiento y protocolos obsoletos TLS 1.0/1.1.",
    outcome: "Pasarelas de pago y transacciones de clientes 100% seguras y continuas sin caídas.",
  },
  {
    icon: Briefcase,
    title: "Estudios y Servicios Corporativos",
    problem: "Clientes institucionales y aseguradoras exigen demostrar diligencia debida y cumplimiento normativo.",
    detects: "Fugas de cabeceras web, ausencia de HSTS y falta de controles de postura perimetral.",
    outcome: "Reportes ejecutivos vCISO exportables en PDF listos para juntas y aseguradoras.",
  },
  {
    icon: Rocket,
    title: "Startups y Empresas Tecnológicas",
    problem: "Despliegues continuos provocan que puertos o subdominios de desarrollo queden expuestos a internet.",
    detects: "Mapeo pasivo de subdominios huérfanos, paneles expuestos y puertos no autorizados.",
    outcome: "Supervisión perimetral continua integrada en los ciclos de lanzamiento sin agentes.",
  },
];

export const AudienceSection: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle ambient light */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold">
            CASOS DE USO EMPRESARIAL
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Diseñado para empresas que valoran su continuidad digital
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-sans">
            Cada sector enfrenta amenazas perimetrales distintas. CYBERCHECK adapta sus guías a las necesidades de tu infraestructura.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AUDIENCE_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl surface-card hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="text-base font-bold text-white font-sans">{card.title}</h3>

                  <div className="space-y-2 text-xs font-sans">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono text-rose-400 font-bold uppercase block">
                        Problema Frecuente:
                      </span>
                      <p className="text-slate-400 leading-snug">{card.problem}</p>
                    </div>

                    <div className="space-y-0.5 pt-1">
                      <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">
                        Qué Detecta CyberCheck:
                      </span>
                      <p className="text-slate-300 leading-snug">{card.detects}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block mb-1">
                    Beneficio Directo:
                  </span>
                  <p className="text-[11px] text-slate-300 font-sans leading-tight">
                    {card.outcome}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
