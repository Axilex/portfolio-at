/**
 * Retourne la variable CSS associée à une méthode HTTP
 */
export function getMethodColor(method: string): string {
  switch (method.toLowerCase()) {
    case 'get':
      return 'var(--color-http-get)';
    case 'post':
      return 'var(--color-http-post)';
    case 'put':
      return 'var(--color-http-put)';
    case 'patch':
      return 'var(--color-http-patch)';
    case 'delete':
      return 'var(--color-http-delete)';
    default:
      return 'var(--color-text-muted)';
  }
}
