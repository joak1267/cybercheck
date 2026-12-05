import net from "net";

export interface ExposedPort {
  port: number;
  service: string;
  isDangerous: boolean;
  severity?: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
}

export interface PortScanResult {
  openPorts: ExposedPort[];
  issues: Array<{
    code: string;
    title: string;
    severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";
    rawEvidence: string;
  }>;
}

const COMMON_PORTS = [
  { port: 21, service: "FTP", isDangerous: true, severity: "HIGH" as const },
  { port: 22, service: "SSH", isDangerous: false, severity: "LOW" as const },
  { port: 23, service: "Telnet (Inseguro)", isDangerous: true, severity: "CRITICAL" as const },
  { port: 25, service: "SMTP", isDangerous: false, severity: "INFO" as const },
  { port: 80, service: "HTTP", isDangerous: false, severity: "INFO" as const },
  { port: 110, service: "POP3", isDangerous: true, severity: "MEDIUM" as const },
  { port: 143, service: "IMAP", isDangerous: true, severity: "MEDIUM" as const },
  { port: 443, service: "HTTPS", isDangerous: false, severity: "INFO" as const },
  { port: 3306, service: "MySQL Database", isDangerous: true, severity: "CRITICAL" as const },
  { port: 5432, service: "PostgreSQL Database", isDangerous: true, severity: "CRITICAL" as const },
  { port: 6379, service: "Redis Cache/DB", isDangerous: true, severity: "CRITICAL" as const },
  { port: 8080, service: "HTTP-Alt / Dev Portal", isDangerous: true, severity: "MEDIUM" as const },
  { port: 8443, service: "HTTPS-Alt", isDangerous: false, severity: "INFO" as const },
  { port: 27017, service: "MongoDB Database", isDangerous: true, severity: "CRITICAL" as const },
  { port: 3389, service: "RDP Remote Desktop", isDangerous: true, severity: "CRITICAL" as const },
];

function checkSinglePort(host: string, portInfo: (typeof COMMON_PORTS)[0], timeoutMs = 1200): Promise<ExposedPort | null> {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let isOpened = false;

    socket.setTimeout(timeoutMs);

    socket.on("connect", () => {
      isOpened = true;
      socket.destroy();
      resolve({
        port: portInfo.port,
        service: portInfo.service,
        isDangerous: portInfo.isDangerous,
        severity: portInfo.severity,
      });
    });

    socket.on("timeout", () => {
      socket.destroy();
      resolve(null);
    });

    socket.on("error", () => {
      socket.destroy();
      resolve(null);
    });

    try {
      socket.connect(portInfo.port, host);
    } catch {
      resolve(null);
    }
  });
}

export async function scanPublicPorts(host: string): Promise<PortScanResult> {
  const result: PortScanResult = {
    openPorts: [],
    issues: [],
  };

  const checks = COMMON_PORTS.map((p) => checkSinglePort(host, p));
  const outcomes = await Promise.all(checks);

  for (const item of outcomes) {
    if (item) {
      result.openPorts.push(item);
      if (item.isDangerous && item.severity) {
        result.issues.push({
          code: `PORT_${item.port}_EXPOSED`,
          title: `Puerto crítico accesible públicamente: ${item.port} (${item.service})`,
          severity: item.severity,
          rawEvidence: `El puerto TCP ${item.port} respondió positivamente a un sondeo de conexión directo desde Internet.`,
        });
      }
    }
  }

  return result;
}
