type LogLevel = "info" | "warn" | "error" | "debug";

class Logger {
  private format(level: LogLevel, message: string, data?: any) {
    const timestamp = new Date().toISOString();
    return {
      timestamp,
      level: level.toUpperCase(),
      message,
      ...(data && { data }),
    };
  }

  info(message: string, data?: any) {
    console.log(JSON.stringify(this.format("info", message, data)));
  }

  warn(message: string, data?: any) {
    console.warn(JSON.stringify(this.format("warn", message, data)));
  }

  error(message: string, data?: any) {
    console.error(JSON.stringify(this.format("error", message, data)));
  }

  debug(message: string, data?: any) {
    if (process.env.NODE_ENV !== "production") {
      console.debug(JSON.stringify(this.format("debug", message, data)));
    }
  }
}

export const logger = new Logger();
