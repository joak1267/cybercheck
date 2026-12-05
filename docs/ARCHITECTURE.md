# CYBERCHECK - Arquitectura del Sistema

## 1. Visión General
**CYBERCHECK** es una plataforma SaaS de ciberseguridad defensiva diseñada para pequeñas y medianas empresas (PyMEs), despachos profesionales y comercios sin departamento técnico de seguridad dedicado. Transforma diagnósticos técnicos complejos en un **Security Score (0-100)** y en planes de acción inmediatos en lenguaje humano con el framework de 5 preguntas (*¿Qué pasa? ¿Por qué importa? ¿Qué riesgo existe? ¿Cómo lo corrijo? ¿Qué prioridad tiene?*).

```
+-------------------------------------------------------------------------+
|                              CYBERCHECK SaaS                            |
+-------------------------------------------------------------------------+
|                                                                         |
|  [ Frontend Layer ] Next.js 15 (App Router) + Tailwind CSS + Dark Mode  |
|         │                                                               |
|         ▼                                                               |
|  [ API Layer ] Route Handlers (Auth, Assets, Scans, Incidents, Phishing)|
|         │                                                               |
|         ├─────────────────────────────────────────┐                     |
|         ▼                                         ▼                     |
|  [ Security Scanner Engine ]             [ Risk & Translation Engine ]  |
|    - SSRF Guard (Strict Target Filter)     - Score Calculator (0-100)   |
|    - DNS & Email (SPF, DMARC, DKIM)        - Human 5-Question Translator|
|    - SSL/TLS & Certificate Expiry          - Phishing Heuristic Engine  |
|    - HTTP Security Headers (HSTS, CSP)     - Diff Detector (Monitoring) |
|    - Non-intrusive Port Exposure           - Incident Playbooks         |
|         │                                         │                     |
|         └────────────────────┬────────────────────┘                     |
|                              ▼                                          |
|                  [ Database: Prisma ORM ]                               |
|                     SQLite / PostgreSQL                                 |
+-------------------------------------------------------------------------+
```

## 2. Componentes Principales

### 2.1 Scanner Engine (`@/lib/scanner-engine`)
- **`SSRFGuard`**: Capa de seguridad perimetral que impide que usuarios utilicen el escáner para atacar redes privadas (RFC 1918), interfaces loopback (`127.0.0.1`), enlaces locales (`169.254.0.0/16`) o metadatos de proveedores cloud (`169.254.169.254`).
- **`DnsScanner`**: Inspecciona registros MX, registros SPF (`v=spf1`), directivas DMARC (`_dmarc.<domain>`), selectores DKIM comunes y registros CAA.
- **`SslScanner`**: Establece un handshake TLS no intrusivo para verificar suites de cifrado, versiones negociadas (detectando TLS 1.0/1.1 obsoletos), vigencia del certificado y días hasta expiración.
- **`HeadersScanner`**: Evalúa cabeceras HTTP de seguridad (`Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`) y detecta fugas de información en cabeceras `Server` o `X-Powered-By`.
- **`PortScanner`**: Sondeo TCP seguro con timeout estricto (1200ms) sobre puertos críticos comunes (bases de datos como MySQL 3306, PostgreSQL 5432, Redis 6379, MongoDB 27017, y RDP 3389).
- **`SubdomainScanner`**: Detección pasiva de subdominios estándar (`www`, `mail`, `portal`, `api`, `vpn`, etc.).

### 2.2 Risk & Translation Engine (`@/lib/risk-engine`)
- **`ScoreCalculator`**: Algoritmo matemático determinístico que calcula el puntaje final entre 0 y 100 y desglosa deducciones por severidad.
- **`HumanTranslator`**: Mapeo sistemático de códigos de vulnerabilidad a lenguaje empresarial claro con guías paso a paso para Cloudflare, Google Workspace, Microsoft 365 y cPanel.
- **`PhishingAnalyzer`**: Motor de detección de patrones fraudulentos en mensajes (urgencia artificial, cebos financieros, petición de claves, dominios acortados/ofuscados).

### 2.3 Incident Response Center (`@/lib/incident-engine`)
- 6 playbooks defensivos estructurados en las 4 fases de ciberseguridad: **Prevención**, **Detección**, **Respuesta** y **Recuperación**.
- Seguimiento de checklist interactivo y persistencia de avance por incidente.

### 2.4 Continuous Monitoring (`@/lib/monitoring-engine`)
- Motor de detección diferencial de estado entre el escaneo $N$ y $N-1$, alertando sobre caídas en el score, nuevos puertos abiertos, vencimiento inminente de certificados o relajación de políticas DMARC.
