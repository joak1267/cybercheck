export interface PhishingIndicator {
  type: "URGENCY" | "CREDENTIAL_THEFT" | "PAYMENT_FRAUD" | "SUSPICIOUS_URL" | "IMPERSONATION" | "ANOMALY";
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  evidence: string;
  explanation: string;
}

export interface PhishingAnalysisResult {
  riskScore: number; // 0 to 100
  riskLevel: "BAJO" | "MEDIO" | "ALTO" | "CRÍTICO";
  verdictTitle: string;
  explanation: string;
  confidence: number;
  indicators: PhishingIndicator[];
  detectedUrls: string[];
  recommendedAction: string;
}

// Regex to extract URLs
const URL_REGEX = /(https?:\/\/[^\s]+)/gi;

// Keywords for artificial urgency
const URGENCY_PATTERNS = [
  { regex: /(cuenta.*bloquead[ao]|suspensi[oó]n.*inmediat[ao])/i, text: "Amenaza de bloqueo o suspensión de cuenta" },
  { regex: /(plazo.*(?:24|48|12).*horas?|dentro.*de.*las.*(?:24|48).*horas?)/i, text: "Límite de tiempo artificial para inducir pánico" },
  { regex: /(act[uú]e.*de.*inmediato|urgente|acci[oó]n.*requerida)/i, text: "Urgencia extrema y presión psicológica" },
  { regex: /(evite.*cierre.*definitivo|cancelaci[oó]n.*inminente)/i, text: "Advertencia coercitiva de pérdida de servicio" },
];

// Keywords for credential and personal data harvesting
const CREDENTIAL_PATTERNS = [
  { regex: /(ingrese.*(?:su|la).*contrase[ñn]a|clave.*de.*seguridad|token.*de.*acceso)/i, text: "Solicitud directa de contraseñas o claves de seguridad" },
  { regex: /(verifi(?:que|car).*(?:sus|las).*credenciales|actualice.*sus.*datos.*de.*acceso)/i, text: "Solicitud de verificación de credenciales de usuario" },
  { regex: /(c[oó]digo.*de.*verificaci[oó]n|c[oó]digo.*sms|ingrese.*el.*c[oó]digo)/i, text: "Petición de códigos de doble factor o SMS" },
];

// Keywords for financial / payment lures
const FINANCIAL_PATTERNS = [
  { regex: /(comprobante.*de.*transferencia|pago.*retenido|factura.*vencida.*adjunta)/i, text: "Cebo financiero: transferencia o factura pendiente" },
  { regex: /(actualice.*su.*tarjeta|datos.*bancarios|cbu|cvu|alias.*bancario)/i, text: "Solicitud de datos bancarios o tarjetas" },
  { regex: /(reembolso.*pendiente|premio.*acreditado|cobro.*no.*reconocido)/i, text: "Señuelo de reembolso o reclamo no reconocido" },
];

// Well-known impersonated brands
const IMPERSONATION_PATTERNS = [
  { regex: /(banco|santander|bbva|galicia|itau|macro|provincia|naci[oó]n|brubank)/i, brand: "Entidad Bancaria" },
  { regex: /(mercado.*pago|mercadolibre|paypal|stripe)/i, brand: "Plataforma de Pagos" },
  { regex: /(microsoft|office\s?365|outlook|google|gmail|apple|icloud)/i, brand: "Proveedor Tecnológico de Cuentas" },
  { regex: /(afip|sat|correo.*argentino|oca|andreani|dhl|fedex)/i, brand: "Organismo Fiscal o Servicio Postal" },
];

// Shorteners and suspicious TLDs
const SUSPICIOUS_URL_PATTERNS = [
  { regex: /(bit\.ly|tinyurl\.com|t\.co|cutt\.ly|rb\.gy|is\.gd)/i, reason: "Uso de acortador de enlaces para ocultar el destino real" },
  { regex: /\.(xyz|top|work|click|link|buzz|live|country|kim|stream)\//i, reason: "Dominio de nivel superior (TLD) frecuentemente abusado en campañas de spam" },
  { regex: /(https?:\/\/[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3})/i, reason: "URL basada directamente en una dirección IP en vez de un nombre de dominio legítimo" },
  { regex: /(@|%40).*https?:/i, reason: "Técnica de ofuscación de credenciales en URL" },
];

export function analyzePhishingMessage(rawText: string): PhishingAnalysisResult {
  if (!rawText || rawText.trim().length === 0) {
    return {
      riskScore: 0,
      riskLevel: "BAJO",
      verdictTitle: "Mensaje vacío",
      explanation: "No se ingresó texto para analizar.",
      confidence: 100,
      indicators: [],
      detectedUrls: [],
      recommendedAction: "Ingrese el contenido de un correo, SMS o mensaje de chat sospechoso.",
    };
  }

  const indicators: PhishingIndicator[] = [];
  let score = 0;

  // 1. URL extraction and inspection
  const detectedUrls = rawText.match(URL_REGEX) || [];
  for (const url of detectedUrls) {
    for (const pattern of SUSPICIOUS_URL_PATTERNS) {
      if (pattern.regex.test(url)) {
        indicators.push({
          type: "SUSPICIOUS_URL",
          severity: "CRITICAL",
          evidence: url,
          explanation: pattern.reason,
        });
        score += 35;
      }
    }
  }

  // 2. Artificial urgency check
  for (const item of URGENCY_PATTERNS) {
    const match = rawText.match(item.regex);
    if (match) {
      indicators.push({
        type: "URGENCY",
        severity: "HIGH",
        evidence: match[0],
        explanation: item.text,
      });
      score += 20;
    }
  }

  // 3. Credential theft triggers
  for (const item of CREDENTIAL_PATTERNS) {
    const match = rawText.match(item.regex);
    if (match) {
      indicators.push({
        type: "CREDENTIAL_THEFT",
        severity: "CRITICAL",
        evidence: match[0],
        explanation: item.text,
      });
      score += 30;
    }
  }

  // 4. Financial lure triggers
  for (const item of FINANCIAL_PATTERNS) {
    const match = rawText.match(item.regex);
    if (match) {
      indicators.push({
        type: "PAYMENT_FRAUD",
        severity: "HIGH",
        evidence: match[0],
        explanation: item.text,
      });
      score += 20;
    }
  }

  // 5. Impersonation checks combined with links
  for (const item of IMPERSONATION_PATTERNS) {
    const match = rawText.match(item.regex);
    if (match && (detectedUrls.length > 0 || indicators.length > 0)) {
      indicators.push({
        type: "IMPERSONATION",
        severity: "MEDIUM",
        evidence: match[0],
        explanation: `Posible intento de suplantar a: ${item.brand}`,
      });
      score += 15;
      break; // flag brand impersonation once
    }
  }

  // Clamp final score
  const finalScore = Math.max(0, Math.min(100, score));

  // Determine risk level and verdict
  let riskLevel: PhishingAnalysisResult["riskLevel"] = "BAJO";
  let verdictTitle = "Riesgo Muy Bajo";
  let explanation = "El mensaje no contiene indicadores evidentes de ingeniería social ni enlaces sospechosos.";
  let recommendedAction = "No se observan anomalías graves, pero mantenga precaución estándar antes de abrir adjuntos.";

  if (finalScore >= 75) {
    riskLevel = "CRÍTICO";
    verdictTitle = "AMENAZA CRÍTICA - PHISHING PROBABLE";
    explanation = "Este mensaje presenta múltiples señales inequívocas compatibles con phishing, suplantación de identidad o robo de credenciales.";
    recommendedAction = "NO haga clic en ningún enlace, NO ingrese contraseñas y reporte el remitente como spam o elimine el mensaje de inmediato.";
  } else if (finalScore >= 50) {
    riskLevel = "ALTO";
    verdictTitle = "Riesgo Alto de Fraude";
    explanation = "Se detectaron técnicas de manipulación psicológica o solicitudes de información confidencial combinadas con enlaces.";
    recommendedAction = "Verifique la autenticidad a través de los canales oficiales directos de la empresa antes de interactuar.";
  } else if (finalScore >= 25) {
    riskLevel = "MEDIO";
    verdictTitle = "Sospecha Moderada";
    explanation = "El mensaje contiene frases de urgencia o menciones financieras que ameritan cautela.";
    recommendedAction = "No descargue archivos adjuntos sin corroborar la identidad del remitente por otra vía.";
  }

  return {
    riskScore: finalScore,
    riskLevel,
    verdictTitle,
    explanation,
    confidence: Math.min(95, 60 + indicators.length * 10),
    indicators,
    detectedUrls,
    recommendedAction,
  };
}
