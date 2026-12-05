# CYBERCHECK 🛡️

> **Plataforma SaaS de Ciberseguridad Defensiva y Gestión de Postura de Riesgo para PyMEs**
> *“Conocé el nivel de seguridad de tu negocio y descubrí qué tenés que corregir antes de que sea demasiado tarde.”*

---

## 🌟 Propuesta de Valor y Diferencial
CYBERCHECK no es otro antivirus ni una herramienta de hacking ofensivo. Es una plataforma integral de **seguridad defensiva** diseñada específicamente para pequeñas y medianas empresas, comercios y profesionales que no cuentan con un departamento de ciberseguridad interno.

Transforma auditorías técnicas complejas en:
1. Un **Security Score (0 - 100)** explicable y auditable.
2. Un desglose en lenguaje humano para cada hallazgo respondiendo:
   - **¿QUÉ PASA?**
   - **¿POR QUÉ IMPORTA?**
   - **¿QUÉ RIESGO EXISTE?**
   - **¿CÓMO LO CORRIJO?**
   - **¿QUÉ PRIORIDAD TIENE?**
3. **Analizador de Phishing**: Detección de engaños en emails, SMS y WhatsApp con evidencias concretas.
4. **Incident Center**: Playbooks paso a paso para responder a cuentas comprometidas, ransomware o filtraciones en las 4 fases de seguridad (Prevención, Detección, Respuesta y Recuperación).
5. **Monitoreo Continuo**: Detección periódica de cambios de configuración, vencimiento de certificados o puertos expuestos.
6. **Reportes Ejecutivos**: Descargables y listos para imprimir en PDF.

---

## 🏗️ Arquitectura Tecnológica
- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Lucide Icons, Dark Mode Enterprise.
- **Backend & API**: Next.js Route Handlers, Node.js Networking & TLS Sockets.
- **Scanner Engine**: Motor modular defensivo (DNS/Email, SSL/TLS, Security Headers, Puertos TCP no invasivos, Subdominios).
- **Protección Anti-SSRF**: `SSRFGuard` con validación estricta de IPs privadas (RFC 1918), loopback, link-local y metadatos cloud.
- **Base de Datos**: Prisma ORM (SQLite para desarrollo local ultrarrápido y PostgreSQL para producción).
- **Testing**: Vitest con 100% de cobertura en cálculos matemáticos, mitigaciones SSRF y traducción de hallazgos.

---

## 🚀 Inicio Rápido (Desarrollo Local)

### Requisitos Previos:
- Node.js v18+ (probado en Node v22)
- npm v9+

### Pasos de Instalación:
```bash
# 1. Clonar o ingresar al directorio del proyecto
cd cybercheck

# 2. Instalar dependencias
npm install

# 3. Sincronizar base de datos local y generar cliente Prisma
npm run prisma:push

# 4. Poblar la base de datos con datos de prueba realistas
npm run prisma:seed

# 5. Ejecutar los tests de seguridad y algoritmos
npm test

# 6. Iniciar el servidor de desarrollo
npm run dev
```

La plataforma estará disponible de inmediato en: **`http://localhost:3000`**

### Credenciales Demo:
- **Usuario**: `admin@cybercheck.local`
- **Contraseña**: `CyberCheck2026!`

---

## 📚 Documentación Técnica Detallada
Para profundizar en cada subsistema, consulta la carpeta `/docs`:
- [Arquitectura del Sistema](./docs/ARCHITECTURE.md)
- [Modelo de Amenazas (STRIDE)](./docs/THREAT_MODEL.md)
- [Diccionario de Base de Datos](./docs/DATABASE.md)
- [Documentación de la API REST](./docs/API.md)
- [Metodología de Puntuación (Security Score)](./docs/RISK_SCORING.md)
- [Guía del Incident Center](./docs/INCIDENT_RESPONSE.md)
- [Despliegue en Producción (Docker)](./docs/DEPLOYMENT.md)
