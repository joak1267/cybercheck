"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HelpCircle,
  Search,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/Button";

interface FAQItem {
  id: number;
  category: "seguridad" | "escaneo" | "operaciones" | "reportes";
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    id: 1,
    category: "seguridad",
    q: "¿Puede un atacante usar CYBERCHECK contra mi empresa?",
    a: "No. En CYBERCHECK es técnicamente imposible auditar un dominio sin antes haber completado la verificación criptográfica de titularidad (vía registro DNS TXT, metaetiqueta HTML o confirmación por correo administrativo). Esto garantiza que sólo los administradores legítimos de la organización puedan ver los resultados y diagnósticos.",
  },
  {
    id: 2,
    category: "escaneo",
    q: "¿El escaneo perimetral puede tirar abajo o ralentizar mi servidor web?",
    a: "Absolutamente no. A diferencia de herramientas de ataque intrusivas o escáneres de denegación de servicio, los análisis de CYBERCHECK son pasivos y no destructivos. Consultan registros públicos de DNS, certificados SSL/TLS, cabeceras HTTP y puertos web estándar con límites estrictos de tasa de peticiones, garantizando un 0% de impacto en la disponibilidad de tu web.",
  },
  {
    id: 3,
    category: "seguridad",
    q: "¿Por qué me piden verificar la titularidad del dominio antes de escanear?",
    a: "Por cumplimiento ético, legal y normativo. Realizar auditorías de seguridad en infraestructura de terceros sin autorización expresa constituye una práctica ilegal en la mayoría de las legislaciones. La verificación criptográfica asegura que cada cliente sea el propietario o apoderado técnico autorizado del activo.",
  },
  {
    id: 4,
    category: "operaciones",
    q: "¿En qué se diferencia CYBERCHECK de un pentest tradicional?",
    a: "Un pentest tradicional es una auditoría puntual y manual realizada por consultores humanos que cuesta miles de dólares, entrega un informe estático de cientos de páginas y queda obsoleto al día siguiente. CYBERCHECK proporciona supervisión perimetral continua y automatizada, traduce los hallazgos a lenguaje comercial claro con guías paso a paso y cuesta una fracción ínfima.",
  },
  {
    id: 5,
    category: "escaneo",
    q: "¿Cómo se calcula el Security Score de 0 a 100?",
    a: "El Security Score es un algoritmo cuantitativo ponderado vCISO que evalúa 4 pilares fundamentales: Seguridad de Correo (SPF/DKIM/DMARC), Criptografía SSL/TLS, Superficie de Exposición & Puertos, y Encabezados HTTP Defensivos. Cada vulnerabilidad activa resta puntos de acuerdo con su severidad (Crítica: -12 pts, Alta: -8 pts, Media: -4 pts, Baja: -2 pts).",
  },
  {
    id: 6,
    category: "operaciones",
    q: "¿Qué pasa si no tengo conocimientos avanzados de ciberseguridad?",
    a: "CYBERCHECK fue concebido específicamente para resolver este problema. Cada hallazgo incluye una explicación en lenguaje humano sencillo, el impacto real en tu negocio (por ejemplo: 'pueden suplantarte para enviar facturas falsas') y la solución exacta con botones para copiar la configuración en tu proveedor de hosting (Cloudflare, cPanel, Nginx, AWS).",
  },
  {
    id: 7,
    category: "seguridad",
    q: "¿Por qué es tan importante configurar DMARC con p=reject en mi empresa?",
    a: "Sin DMARC o con la directiva p=none (modo pasivo), cualquier persona en el mundo puede enviar un correo fingiendo ser 'pagos@tuempresa.com' y el servidor del cliente lo aceptará. Al configurar p=quarantine o p=reject, los servidores receptores (como Gmail o Microsoft 365) bloquean y descartan de inmediato los correos falsos.",
  },
  {
    id: 8,
    category: "escaneo",
    q: "¿CYBERCHECK instala algún agente o software en mis servidores?",
    a: "No requiere ningún agente, binario ni plugin en tus servidores. La auditoría se realiza de manera perimetral externa tal como la vería un atacante o auditor desde internet, evitando conflictos con tu sistema operativo o dependencias de software.",
  },
  {
    id: 9,
    category: "seguridad",
    q: "¿Mis contraseñas o datos confidenciales quedan almacenados en CYBERCHECK?",
    a: "No. CYBERCHECK jamás solicita ni almacena contraseñas de cPanel, llaves SSH privadas ni credenciales de bases de datos. Todo el análisis se basa en información públicamente observable del perímetro digital.",
  },
  {
    id: 10,
    category: "operaciones",
    q: "¿Puedo auditar subdominios o entornos de prueba (staging)?",
    a: "Sí. Una vez verificado el dominio raíz (ej: miempresa.com), CYBERCHECK descubre y te permite supervisar subdominios vinculados como api.miempresa.com, staging.miempresa.com o mail.miempresa.com.",
  },
  {
    id: 11,
    category: "operaciones",
    q: "¿Cómo me ayuda CYBERCHECK si ya sufrí un incidente de seguridad?",
    a: "La plataforma cuenta con el Centro de Incidentes vCISO, equipado con 6 playbooks de contingencia estructurados (ransomware, cuentas comprometidas, fuga de credenciales, phishing activo). Cada playbook incluye checklists guiados paso a paso con acciones prioritarias para contener el daño y coordinar la recuperación.",
  },
  {
    id: 12,
    category: "reportes",
    q: "¿Qué validez tienen los reportes ejecutivos exportados para aseguradoras o auditorías?",
    a: "Los reportes ejecutivos de CYBERCHECK están estructurados siguiendo marcos de referencia como CIS Controls y NIST Cybersecurity Framework. Incluyen sellos de tiempo inmutables, evidencia empírica de pruebas y la postura cuantitativa del perímetro, siendo ampliamente aceptados por aseguradoras de ciberriesgo y auditorías de cumplimiento.",
  },
];

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("todas");
  const [openId, setOpenId] = useState<number | null>(1);

  const filteredFaqs = FAQS.filter((item) => {
    const matchesCategory =
      selectedCategory === "todas" || item.category === selectedCategory;
    const matchesQuery =
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      <PublicNavbar />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>RESPUESTAS CLARAS Y DIRECTAS</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Preguntas Frecuentes
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-sans max-w-2xl mx-auto">
              Todo lo que necesitás saber sobre la tecnología defensiva de CYBERCHECK, la privacidad de tus datos y cómo ayudamos a proteger tu organización.
            </p>
          </div>

          {/* Search & Categories Bar */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="h-4 w-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por palabra clave (ej: DMARC, pentest, titulares, agente)..."
                className="w-full bg-[#080d19] border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs sm:text-sm font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { id: "todas", label: "Todas (12)" },
                { id: "seguridad", label: "Seguridad & Privacidad" },
                { id: "escaneo", label: "Escáneres & Score" },
                { id: "operaciones", label: "Operaciones & Incidentes" },
                { id: "reportes", label: "Reportes & Compliance" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold"
                      : "bg-[#080d19] border border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-[#080d19] border border-slate-800 text-slate-400 text-xs font-mono">
                No se encontraron preguntas que coincidan con tu búsqueda.
              </div>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl border border-slate-800 bg-[#080d19] overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="w-full text-left p-5 flex items-center justify-between gap-4 text-xs sm:text-sm font-bold text-white hover:text-cyan-300 transition-colors"
                    >
                      <span className="leading-snug">{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-cyan-400" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans border-t border-slate-800/60 mt-1">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Still have questions? */}
          <div className="p-8 rounded-2xl border border-slate-800 bg-[#070c16] text-center space-y-4">
            <h3 className="text-lg font-bold text-white">¿Tenés una consulta técnica específica?</h3>
            <p className="text-xs text-slate-400 max-w-lg mx-auto">
              Nuestro equipo de ingeniería de seguridad responde consultas técnicas y comerciales habitualmente en menos de 24 horas.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/contact">
                <Button variant="secondary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Escribir al Equipo Técnico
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
