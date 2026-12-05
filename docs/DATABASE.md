# CYBERCHECK - Diccionario de Base de Datos y Modelo de Datos

## 1. Diagrama Entidad-Relación

```
[ User ] ────────< [ UserMembership ] >──────── [ Organization ]
                                                       │
         ┌─────────────────────┬───────────────────────┼──────────────────────┐
         │                     │                       │                      │
         ▼                     ▼                       ▼                      ▼
     [ Asset ]            [ Incident ]        [ PhishingAnalysis ]       [ AuditLog ]
         │
    ┌────┴────────┐
    ▼             ▼
[ Scan ]     [ Subdomain ]
    │
    ▼
[ Finding ]
```

## 2. Descripción de Tablas

### `Organization` (Inquilino / Tenant)
- `id` (String / UUID): Identificador único de la empresa.
- `name` (String): Razón social o nombre de fantasía.
- `slug` (String, Unique): Identificador amigable para URLs.
- `plan` (Enum/String): `FREE`, `PRO`, `BUSINESS`, `ENTERPRISE`.
- `maxDomains` (Int): Límite de dominios autorizados según suscripción.

### `User`
- `id` (String / UUID): Identificador único del usuario.
- `email` (String, Unique): Correo corporativo del usuario.
- `passwordHash` (String): Hash seguro bcrypt.
- `name` (String): Nombre y apellido.
- `systemRole` (String): `USER` o `SYSTEM_ADMIN`.

### `UserMembership` (Membresía y RBAC)
- `userId` (FK -> User): Usuario asociado.
- `organizationId` (FK -> Organization): Empresa a la que pertenece.
- `role` (Enum/String): `OWNER`, `ADMIN`, `SECURITY_ANALYST`, `VIEWER`.

### `Asset` (Activos monitoreados)
- `id` (String / UUID): Identificador del activo.
- `organizationId` (FK -> Organization): Propietario del activo.
- `domain` (String): Nombre de dominio principal (ej. `empresa.com`).
- `verified` (Boolean): Indica si la titularidad fue confirmada.
- `verificationToken` (String): Token único generado para validación TXT o meta tag.
- `status` (String): `ACTIVE` o `PAUSED`.
- `lastScannedAt` (DateTime): Fecha del último análisis.

### `Scan` (Historial de Escaneos)
- `id` (String / UUID): Identificador de la ejecución.
- `assetId` (FK -> Asset): Activo evaluado.
- `status` (Enum/String): `PENDING`, `RUNNING`, `COMPLETED`, `FAILED`.
- `score` (Int): Security Score calculado (0 a 100).
- `triggerType` (String): `MANUAL` o `SCHEDULED`.
- `durationMs` (Int): Tiempo de ejecución en milisegundos.

### `Finding` (Hallazgos Traducidos)
- `id` (String / UUID): Identificador del hallazgo.
- `scanId` (FK -> Scan): Escaneo de origen.
- `category` (String): `EMAIL_SECURITY`, `SSL_TLS`, `SECURITY_HEADERS`, `EXPOSURE`, `DNS`, `REPUTATION`.
- `severity` (String): `CRITICAL`, `HIGH`, `MEDIUM`, `LOW`, `INFO`.
- `code` (String): Código estándar (ej. `DMARC_MISSING`, `PORT_3306_EXPOSED`).
- `title` (String): Título descriptivo.
- `humanSummary` (String): **¿Qué pasa?**
- `businessImpact` (String): **¿Por qué importa?**
- `riskDetails` (String): **¿Qué riesgo existe?**
- `remediation` (String): **¿Cómo lo corrijo?**
- `priority` (String): Nivel de urgencia.
- `technicalData` (JSON): Evidencia técnica cruda.
- `scoreDeduction` (Int): Puntos restados del Security Score.

### `Incident` (Incident Center)
- `id` (String / UUID): Identificador del incidente.
- `organizationId` (FK -> Organization): Empresa afectada.
- `title` (String): Título del caso.
- `playbookType` (String): Tipo de playbook defensivo.
- `status` (String): `OPEN`, `CONTAINED`, `RESOLVED`.
- `currentPhase` (String): `PREVENTION`, `DETECTION`, `RESPONSE`, `RECOVERY`.
- `checklistProgress` (JSON): Estado de completitud de cada paso interactivo.

### `PhishingAnalysis`
- `id` (String / UUID): Identificador del análisis.
- `organizationId` (FK -> Organization): Empresa consultante.
- `rawSnippetPreview` (String): Primeros caracteres del texto sospechoso.
- `riskScore` (Int): Puntuación de riesgo (0 a 100).
- `riskLevel` (String): `BAJO`, `MEDIO`, `ALTO`, `CRÍTICO`.
- `findingsJson` (JSON): Lista de evidencias detectadas.

### `AuditLog`
- `id` (String / UUID): Identificador del evento.
- `organizationId` (FK -> Organization): Empresa auditada.
- `userId` (FK -> User): Operador responsable.
- `action` (String): Nombre de la acción ejecutada.
- `ipAddress` (String): Dirección IP de la solicitud.
- `userAgent` (String): Cliente del navegador.
- `details` (JSON): Contexto adicional del evento.
