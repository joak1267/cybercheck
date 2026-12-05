# CYBERCHECK - Metodología y Algoritmo del Security Score

## 1. Fundamentos
El **Security Score** de CYBERCHECK es una métrica comprensible y auditable (rango de 0 a 100 puntos) que cuantifica la exposición real de los activos digitales públicos de una empresa frente a atacantes oportunistas y campañas automatizadas.

A diferencia de los escáneres técnicos que muestran listas interminables de números CVSS descontextualizados, el Security Score de CYBERCHECK:
1. Parte de una base de **100 puntos (Postura Óptima)**.
2. Aplica deducciones exactas y justificadas basadas en **severidad real**, **facilidad de explotación** y **superficie de ataque**.
3. Detalla en un **Libro Contable de Puntuación (Score Ledger)** cada punto restado y su motivo.

---

## 2. Fórmula Matemática

$$\text{Security Score} = \max\left(0, \min\left(100, 100 - \sum_{i=1}^{n} \text{Deducción}_i\right)\right)$$

### Tabla de Deducciones Base por Hallazgo:
| Severidad | Deducción Base | Justificación Defensiva |
| :--- | :---: | :--- |
| **CRITICAL** | **22 puntos** | Fallas que permiten intrusión directa o compromiso inmediato. Ejemplos: Puerto de base de datos expuesto (MySQL 3306, PostgreSQL 5432, Redis 6379, MongoDB 27017, RDP 3389), Certificado SSL vencido, o Ausencia total de DMARC con servidores MX activos (suplantación trivial de identidad). |
| **HIGH** | **12 puntos** | Configuraciones inseguras que facilitan ataques dirigidos o interceptación de tráfico. Ejemplos: Política DMARC en modo pasivo (`p=none`), Falta de registro SPF o SPF con `+all`, Ausencia de cabecera HSTS en sitios web, o soporte de protocolos obsoletos SSLv3/TLS 1.0/1.1. |
| **MEDIUM** | **6 puntos** | Ausencia de capas defensivas complementarias o divulgación de información. Ejemplos: Falta de protección contra Clickjacking (`X-Frame-Options`), Falta de `Content-Security-Policy` (CSP), Divulgación de versiones en cabeceras de servidor (`Server: Apache/2.4.41`). |
| **LOW** | **2 puntos** | Desviaciones menores de buenas prácticas recomendadas. Ejemplos: Falta de `Referrer-Policy`, tiempo de vigencia HSTS inferior a 6 meses, o falta de registros de autorización de certificados (CAA). |
| **INFO** | **0 puntos** | Información contextual que no compromete la seguridad (ej. emisor del certificado, nombres de servidores NS, tecnologías detectadas). |

---

## 3. Escala y Clasificación UX

| Rango de Score | Calificación | Estado UX | Indicador Visual | Recomendación de Negocio |
| :---: | :---: | :--- | :---: | :--- |
| **90 - 100** | **A** | **Blindado** | Verde (`#10b981`) | Excelente postura defensiva. Mantener monitoreo continuo. |
| **75 - 89** | **B** | **Favorable** | Cyan (`#06b6d4`) | Buena seguridad general con pequeñas oportunidades de mejora. |
| **60 - 74** | **C** | **Riesgo Moderado** | Ámbar (`#f59e0b`) | Exposición intermedia. Se recomienda corregir en un plazo de 7 a 14 días. |
| **40 - 59** | **D** | **Riesgo Elevado** | Naranja (`#ea580c`) | Riesgo alto de compromiso. Falta de defensas críticas contra phishing o suplantación. |
| **0 - 39** | **F** | **Crítico** | Rojo (`#f43f5e`) | Vulnerabilidad grave. Requiere intervención técnica inmediata en las próximas 24 horas. |
