# CYBERCHECK - Threat Model (Modelo de Amenazas)

## 1. Alcance y Filosofía Defensiva
Como plataforma de ciberseguridad, CYBERCHECK está expuesta a ser el objetivo de atacantes o a ser utilizada como vector para atacar a terceros. Este documento describe el análisis de amenazas basado en la metodología **STRIDE** y las contramedidas implementadas en el código.

---

## 2. Matriz STRIDE

| Categoría STRIDE | Amenaza Identificada | Impacto | Mitigación Implementada en CYBERCHECK |
| :--- | :--- | :--- | :--- |
| **Spoofing** (Suplantación) | Un atacante secuestra la sesión de un usuario de una organización o falsifica peticiones API. | Alto | - Cookies de sesión con flags `HttpOnly`, `Secure`, `SameSite=Lax`.<br>- Almacenamiento de contraseñas con hash `bcrypt` (10 rounds).<br>- Validación estricta de identidad en cada llamada a la API. |
| **Tampering** (Manipulación) | Modificación no autorizada de resultados de escaneo, puntajes o descarte arbitrario de incidentes. | Alto | - Integridad referencial con Prisma ORM.<br>- Transacciones atómicas.<br>- Verificación de rol y membresía (`OWNER`, `ADMIN`, `SECURITY_ANALYST`) antes de cualquier modificación. |
| **Repudiation** (Repudio) | Un usuario afirma no haber solicitado el escaneo de un dominio objetivo. | Medio | - Registro inmutable en la tabla `AuditLog` guardando: `userId`, `organizationId`, IP de origen, `User-Agent` y timestamp exacto. |
| **Information Disclosure** | Vulnerabilidad de acceso a objetos (BOLA/IDOR): La Empresa A intenta consultar los escaneos o incidentes de la Empresa B. | Crítico | - **Aislamiento Multi-Tenant por Diseño**: Cada consulta a la base de datos incluye explícitamente la condición `organizationId: authContext.organizationId`.<br>- Ningún identificador secuencial predecible (se utilizan UUID v4 para todas las entidades). |
| **Denial of Service** | Sobrecarga del escáner con cientos de solicitudes concurrentes hacia un mismo dominio o hacia el servidor CYBERCHECK. | Alto | - Cola de escaneos asíncrona con timeouts estrictos (máx. 1200ms en puertos, 4000ms en SSL, 5000ms en HTTP).<br>- Limitación de escaneos manuales por dominio y por plan. |
| **Elevation of Privilege** | Un usuario con rol `VIEWER` intenta agregar activos, modificar incidentes o invitar nuevos usuarios. | Alto | - Verificación de RBAC en el controlador antes de procesar operaciones de escritura. |
| **SSRF (Server-Side Request Forgery)** | Un usuario ingresa `http://169.254.169.254` o `192.168.1.1` para que el servidor de CYBERCHECK sondee redes locales internas o extraiga credenciales de metadatos de AWS/GCP. | **Extremo (Top 1)** | - **`SSRFGuard` estricto**: Bloqueo absoluto de todas las redes privadas (RFC 1918), loopback (`127.0.0.0/8`, `::1`), link-local (`169.254.0.0/16`), multicast y rangos reservados.<br>- Resolución DNS previa para verificar que el dominio no resuelva a una IP interna (protección contra DNS Rebinding). |

---

## 3. Principio de Menor Privilegio (Least Privilege)
- El motor de escaneo de CYBERCHECK nunca ejecuta código en el destino ni envía payloads de explotación de vulnerabilidades.
- Las conexiones TCP son no destructivas (handshake SYN/ACK y cierre inmediato FIN/RST sin inyección de datos).
- El escáner opera con permisos de usuario sin privilegios en el sistema operativo.
