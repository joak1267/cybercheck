"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Building,
  Globe,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield,
  HelpCircle,
} from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [domain, setDomain] = useState("");
  const [subject, setSubject] = useState("demo");
  const [message, setMessage] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <PublicNavbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <Mail className="h-3.5 w-3.5" />
              <span>CANAL DIRECTO DE COMUNICACIÓN</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Contacto y Ventas Corporativas
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-sans">
              Estamos a tu disposición para demostraciones guiadas, consultas técnicas sobre escaneo perimetral o requerimientos especiales de cumplimiento.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-[#080d19] border border-slate-800 space-y-4">
                <h2 className="text-base font-bold text-white">Atención y Soporte Directo</h2>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Nuestro equipo de ingenieros defensivos atiende directamente cada solicitud sin bots genéricos de respuesta.
                </p>

                <div className="space-y-3 pt-2 text-xs font-mono">
                  <div className="p-3 rounded-lg bg-[#050811] border border-slate-800 space-y-1">
                    <span className="text-slate-500 text-[10px] uppercase block">
                      CONSULTAS COMERCIALES & DEMOS
                    </span>
                    <span className="text-cyan-400 font-bold">ventas@cybercheck.local</span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#050811] border border-slate-800 space-y-1">
                    <span className="text-slate-500 text-[10px] uppercase block">
                      SEGURIDAD & REPORTE DE INCIDENTES
                    </span>
                    <span className="text-cyan-400 font-bold">security@cybercheck.local</span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#050811] border border-slate-800 space-y-1">
                    <span className="text-slate-500 text-[10px] uppercase block">
                      TIEMPO PROMEDIO DE RESPUESTA
                    </span>
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Menos de 2 horas hábiles</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fast FAQ link card */}
              <div className="p-5 rounded-xl bg-[#060a14] border border-slate-800 text-xs space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono">
                  <HelpCircle className="h-4 w-4" />
                  <span>¿Buscás respuestas inmediatas?</span>
                </div>
                <p className="text-slate-400">
                  Podés consultar nuestra sección de preguntas frecuentes donde explicamos en detalle los escaneos y la metodología.
                </p>
                <Link href="/faq" className="text-cyan-400 font-mono hover:underline inline-block pt-1">
                  Explorar 12 Preguntas Frecuentes →
                </Link>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7 bg-[#070c16] border border-slate-800 rounded-2xl p-6 sm:p-8 relative">
              {isSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white">¡Mensaje Enviado con Éxito!</h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Hemos recibido tu solicitud. Uno de nuestros especialistas se pondrá en contacto con vos a la brevedad a <strong>{email}</strong>.
                  </p>
                  <div className="pt-4">
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => {
                        setIsSuccess(false);
                        setName("");
                        setEmail("");
                        setMessage("");
                      }}
                    >
                      Enviar otra consulta
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                        Nombre y Apellido *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej: Laura Gómez"
                        className="w-full bg-[#030712] border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                        Correo Corporativo *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="laura@tuempresa.com"
                        className="w-full bg-[#030712] border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                        Nombre de la Empresa
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Ej: Distribuidora Norte SA"
                        className="w-full bg-[#030712] border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                        Dominio Web Principal
                      </label>
                      <input
                        type="text"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        placeholder="tuempresa.com"
                        className="w-full bg-[#030712] border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                      Motivo de Contacto
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#030712] border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                    >
                      <option value="demo">Solicitar Demostración Guiada vCISO</option>
                      <option value="enterprise">Plan Enterprise / Múltiples Dominios</option>
                      <option value="technical">Consulta Técnica de Escaneo</option>
                      <option value="support">Soporte Técnico para Cliente Activo</option>
                      <option value="billing">Facturación y Pagos</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                      Mensaje o Consulta Detallada *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Contanos brevemente sobre la infraestructura de tu empresa o qué requerimientos específicos tenés..."
                      className="w-full bg-[#030712] border border-slate-800 rounded-lg px-3 py-2.5 text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    isLoading={isLoading}
                    variant="primary"
                    size="lg"
                    className="w-full mt-2"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Enviar Consulta Comercial
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
