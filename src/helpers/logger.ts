export const logger = {
  debug: (
    fileName: string,
    functionName: string,
    message: string,
    ...args: unknown[]
  ): void => console.log('debug', fileName, functionName, message, ...args),
  info: (
    fileName: string,
    functionName: string,
    message: string,
    ...args: unknown[]
  ): void => console.log('info', fileName, functionName, message, ...args),
  warn: (
    fileName: string,
    functionName: string,
    message: string,
    ...args: unknown[]
  ): void => console.log('warn', fileName, functionName, message, ...args),
  error: (error: unknown, captureContext: any): void =>
    console.error(error, captureContext),
};
