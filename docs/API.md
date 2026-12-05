# CYBERCHECK - Documentación de la API REST

## 1. Autenticación y Sesiones
Todas las rutas autenticadas utilizan cookies de sesión firmadas con `HttpOnly`, `Secure` y `SameSite=Lax`.

---

## 2. Endpoints Principales

### 2.1 Autenticación (`/api/auth`)
- `POST /api/auth/login`:
  - **Body**: `{ "email": "admin@empresa.com", "password": "..." }`
  - **Respuesta**: `{ "success": true, "user": { ... }, "organization": { ... } }`
- `POST /api/auth/register`:
  - **Body**: `{ "name": "...", "email": "...", "password": "...", "organizationName": "..." }`
  - **Respuesta**: `{ "success": true, "user": { ... } }`
- `GET /api/auth/me`:
  - **Respuesta**: Perfil del usuario autenticado y organización activa.

### 2.2 Gestión de Activos (`/api/assets`)
- `GET /api/assets`:
  - Retorna la lista de dominios de la empresa con su último Security Score y estado.
- `POST /api/assets`:
  - **Body**: `{ "domain": "empresa.com" }`
  - **Validación**: `SSRFGuard` verifica que el dominio no apunte a redes privadas o internas.
  - **Respuesta**: `{ "asset": { "id": "...", "domain": "empresa.com", "verificationToken": "..." } }`

### 2.3 Motor de Escaneos (`/api/scans`)
- `POST /api/scans`:
  - Dispara un nuevo análisis defensivo sobre un activo registrado.
  - **Body**: `{ "assetId": "uuid-del-activo" }`
  - **Proceso**:
    1. Ejecuta `SSRFGuard`.
    2. Ejecuta en paralelo DNS, SSL/TLS, Headers, Puertos públicos no invasivos y Subdominios.
    3. Calcula el Security Score con `ScoreCalculator`.
    4. Traduce hallazgos con `HumanTranslator`.
    5. Guarda el escaneo y los hallazgos en base de datos.
  - **Respuesta**: `{ "scanId": "...", "score": 82, "findingsCount": 4 }`
- `GET /api/scans/[id]`:
  - Retorna los resultados detallados del escaneo, el desglose de deducciones y los hallazgos explicados en lenguaje humano.

### 2.4 Analizador de Phishing (`/api/phishing/analyze`)
- `POST /api/phishing/analyze`:
  - **Body**: `{ "text": "Texto del email, SMS o WhatsApp sospechoso" }`
  - **Respuesta**:
    ```json
    {
      "riskScore": 92,
      "riskLevel": "CRÍTICO",
      "verdictTitle": "AMENAZA CRÍTICA - PHISHING PROBABLE",
      "explanation": "El mensaje contiene presión psicológica artificial y enlaces engañosos...",
      "indicators": [ ... ],
      "recommendedAction": "NO haga clic ni entregue credenciales..."
    }
    ```

### 2.5 Incident Center (`/api/incidents`)
- `GET /api/incidents`:
  - Lista los casos de incidentes creados para la organización.
- `POST /api/incidents`:
  - **Body**: `{ "title": "Sospecha de acceso", "playbookType": "ACCOUNT_TAKEOVER" }`
- `PATCH /api/incidents/[id]`:
  - Actualiza el checklist interactivo de pasos completados y la fase actual (`PREVENTION`, `DETECTION`, `RESPONSE`, `RECOVERY`).
