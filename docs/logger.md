# Logger Utility

A robust, centralized logging solution for Next.js (client & server). Use this utility to ensure consistent, contextual, and future-proof logging across your application.

## Features
- **Log Levels:** `debug`, `info`, `warn`, `error`
- **Context Support:** Attach extra data to any log for traceability
- **Error Handling:** Prints stack traces and supports error objects
- **Environment Awareness:** `debug` logs only in non-production
- **Extensible:** Ready for remote log reporting (e.g., Sentry, Datadog)
- **Consistent Format:** ISO timestamps, structured output

## Usage

Import the logger:
```ts
import logger from '@/utils/logger';
```

### Info Log
```ts
logger.info('User login successful', { context: { userId: 'abc123' } });
```

### Error Log
```ts
try {
  // some code
} catch (err) {
  logger.error('Failed to process payment', { error: err, context: { orderId: 42 } });
}
```

### Debug Log
```ts
logger.debug('Debugging info', { context: { foo: 'bar' } });
```

### Warn Log
```ts
logger.warn('Potential issue detected', { context: { module: 'auth' } });
```

## Extending
- To add remote log reporting, update the `logger.error` method in `src/utils/logger.ts`.
- For file logging or more advanced features, wrap or extend this module.

## Best Practices
- Use `context` to add structured, searchable metadata.
- Avoid leaving raw `console.log` in production code—use this logger for all output.
- Keep sensitive information out of logs in production.

---

_Last updated: 2025-07-04_
