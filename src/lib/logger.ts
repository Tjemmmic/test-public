/**
 * Minimal timestamped logger. Dependency-free so the service needs no logging
 * library.
 */
function line(level: string, message: string): string {
  return `${new Date().toISOString()} [${level}] ${message}`;
}

export const logger = {
  info(message: string): void {
    console.log(line("info", message));
  },
  error(message: string): void {
    console.error(line("error", message));
  },
};
