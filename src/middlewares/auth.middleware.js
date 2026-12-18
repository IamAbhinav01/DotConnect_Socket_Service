// HTTP/1.1 200 OK
// Set-Cookie: access_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c; Max-Age=3600; Path=/; HttpOnly; Secure; SameSite=Strict
// Content-Type: application/json

function parseJWTCookie(cookieHeader) {
  return cookieHeader
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith('jwt='))
    ?.slice(4);
}

export function socketAuthMiddleware(socket, next) {
  try {
  } catch (err) {
    next(err);
  }
}
