# CYBERCHECK - Guía y Metodología del Incident Center

## 1. Filosofía de Respuesta Defensiva
Para una PyME sin equipo técnico de ciberseguridad, un incidente de seguridad suele ser una experiencia paralizante. El **Incident Center** de CYBERCHECK guía al responsable del negocio a través de procedimientos defensivos estructurados en las cuatro fases universales de la gestión de incidentes:

```
[ 1. PREVENCIÓN ] ──> [ 2. DETECCIÓN ] ──> [ 3. RESPUESTA ] ──> [ 4. RECUPERACIÓN ]
```

---

## 2. Playbooks Disponibles

### 1. Compromiso de Cuenta Corporativa (`ACCOUNT_TAKEOVER`)
- **Escenario**: Sospecha o confirmación de acceso no autorizado a Google Workspace, Microsoft 365, o panel de hosting.
- **Acciones Clave**:
  1. *Respuesta*: Expulsar sesiones activas en todos los dispositivos.
  2. *Respuesta*: Restablecer contraseñas con generador robusto.
  3. *Respuesta*: Activar autenticación multifactor (MFA/2FA) con aplicación autenticadora.
  4. *Detección*: Auditar reglas ocultas de reenvío automático de correo (vector común para robo de facturas).
  5. *Recuperación*: Notificar a clientes si se enviaron mensajes fraudulentos.
  6. *Prevención*: Activar políticas de contraseñas y acceso condicional.

### 2. Interacción con Phishing (`PHISHING_ATTACK`)
- **Escenario**: Un colaborador hizo clic en un enlace engañoso, ingresó credenciales o descargó un archivo.
- **Acciones Clave**:
  1. *Respuesta*: Desconectar de inmediato el equipo de la red (cortar Wi-Fi o desenchufar Ethernet).
  2. *Respuesta*: Cambiar contraseñas ingresadas desde un segundo dispositivo no infectado.
  3. *Detección*: Escaneo antivirus exhaustivo en frío.
  4. *Recuperación*: Bloquear el dominio malicioso a nivel DNS en la empresa.
  5. *Prevención*: Capacitación inmediata con el Analizador de Phishing de CYBERCHECK.

### 3. Sospecha de Ransomware (`RANSOMWARE_SUSPECTED`)
- **Escenario**: Archivos cifrados con extensiones anómalas, notas de rescate o lentitud extrema en carpetas compartidas.
- **Acciones Clave**:
  1. *Respuesta*: Desconexión física inmediata de la red de toda la oficina para frenar el movimiento lateral.
  2. *Respuesta*: **NO apagar abruptamente** los equipos (suspender o hibernar para preservar claves en RAM).
  3. *Detección*: Identificar la máquina origen (Paciente Cero).
  4. *Recuperación*: Validar copias de respaldo desconectadas (Backups Offline).
  5. *Prevención*: NUNCA pagar el rescate y consultar descifradores públicos oficiales.

### 4. Sitio Web Alterado (`WEBSITE_TAMPERING`)
- **Escenario**: Desfiguración (Defacement), inyección de spam o alerta de Google Safe Browsing.
- **Acciones Clave**: Poner en mantenimiento 503, cambiar credenciales de hosting y base de datos, detectar webshells en archivos modificados en las últimas 72h, restaurar backup limpio y solicitar reconsideración a Google.

### 5. Contraseña Filtrada (`CREDENTIAL_LEAK`)
- **Escenario**: Detección de claves de la empresa en brechas públicas.
- **Acciones Clave**: Forzar cambio en todos los servicios que reutilicen la clave y forzar MFA.

### 6. Actividad Anómala (`SUSPICIOUS_ACTIVITY`)
- **Escenario**: Picos de tráfico o comportamientos anómalos.
- **Acciones Clave**: Correr escaneo perimetral en CYBERCHECK, aislar servicios no esenciales y aplicar reglas en Firewall/WAF.
