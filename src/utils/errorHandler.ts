import { Logger } from './logger';

export function handleError(error: unknown, context?: string): void {
  const message = error instanceof Error ? error.message : String(error);
  Logger.error(`Error in ${context ?? 'unknown context'}: ${message}`);
}
