// ============================================================
// CyberSafe-UZ — Structured Logger
// Production-grade logging with security event tracking
// ============================================================

type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'security';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
  userId?: string;
  sessionId?: string;
}

const isDev = process.env.NODE_ENV === 'development';

function createLogEntry(
  level: LogLevel,
  message: string,
  context?: Record<string, unknown>
): LogEntry {
  return {
    level,
    message,
    timestamp: new Date().toISOString(),
    context,
  };
}

function output(entry: LogEntry): void {
  if (!isDev && entry.level === 'debug') return;

  const prefix = `[CyberSafe-UZ][${entry.level.toUpperCase()}]`;
  const msg = `${prefix} ${entry.message}`;

  switch (entry.level) {
    case 'debug': console.debug(msg, entry.context ||'');
      break;
    case 'info': console.info(msg, entry.context ||'');
      break;
    case 'warn': console.warn(msg, entry.context ||'');
      break;
    case 'error': console.error(msg, entry.context ||'');
      break;
    case 'security':
      // In production: send to SIEM / audit log service
      console.warn(`🔒 ${msg}`, entry.context || '');
      break;
  }
}

export const logger = {
  debug: (message: string, context?: Record<string, unknown>) =>
    output(createLogEntry('debug', message, context)),

  info: (message: string, context?: Record<string, unknown>) =>
    output(createLogEntry('info', message, context)),

  warn: (message: string, context?: Record<string, unknown>) =>
    output(createLogEntry('warn', message, context)),

  error: (message: string, context?: Record<string, unknown>) =>
    output(createLogEntry('error', message, context)),

  /**
   * Security events — in production these go to immutable audit log
   */
  security: (message: string, context?: Record<string, unknown>) =>
    output(createLogEntry('security', message, context)),

  /**
   * Log a threat detection event
   */
  threat: (phoneNumber: string, riskScore: number, scamType: string) =>
    output(
      createLogEntry('security', 'Threat detected', {
        phoneNumber: phoneNumber.replace(/\d{4}$/, '****'), // mask last 4 digits
        riskScore,
        scamType,
      })
    ),
};
