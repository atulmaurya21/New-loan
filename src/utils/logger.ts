/**
 * Centralized logging utility for Next.js apps (client & server).
 * Supports log levels, context, error handling, and future extensibility (e.g. remote logging).
 * Usage: import logger from '@/utils/logger'; logger.info('msg', { context });
 */

// Log levels
export type LogLevel = "debug" | "info" | "warn" | "error";

interface LogOptions {
  context?: Record<string, unknown>;
  error?: unknown;
}

function format(level: LogLevel, message: string, opts?: LogOptions) {
  const time = new Date().toISOString();
  let log = `[${time}] [${level.toUpperCase()}] ${message}`;
  if (opts?.context) log += ` | context: ${JSON.stringify(opts.context)}`;
  if (opts?.error) log += ` | error: ${opts.error instanceof Error ? opts.error.stack : String(opts.error)}`;
  return log;
}

const logger = {
  debug: (msg: string, opts?: LogOptions) => {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(format("debug", msg, opts));
    }
  },
  info: (msg: string, opts?: LogOptions) => {
    console.info(format("info", msg, opts));
  },
  warn: (msg: string, opts?: LogOptions) => {
    console.warn(format("warn", msg, opts));
  },
  error: (msg: string, opts?: LogOptions) => {
    console.error(format("error", msg, opts));
    // TODO: send errors to remote service here
  },
};

export default logger;
