// HTTP/1.1 200 OK
// Set-Cookie: access_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c; Max-Age=3600; Path=/; HttpOnly; Secure; SameSite=Strict
// Content-Type: application/json

import { Socket } from 'socket.io';
import { EnvConfiguration } from '../config';
import {
  InvalidRequest,
  UnAuthorisedRequest,
} from '../errors/customErrors.error';
import jwt from 'jsonwebtoken';

export function socketAuthMiddleware(socket, next) {
  const rawCookie = socket.handshake.headers.cookie || '';
  const token = rawCookie
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith('jwt='))
    ?.slice(4);
  if (!token) {
    return next(new UnAuthorisedRequest('Unauthorized: jwt cookie missing'));
  }
  try {
    const payload = jwt.verify(token, EnvConfiguration.JWT_SECRET, {
      algorithms: ['HS256'],
    });

    if (!payload.userId) {
      next(new InvalidRequest('Unauthorized: invalid token payload'));
    }

    socket.data.userId = payload.userId;

    next();
  } catch (err) {
    next(new UnAuthorisedRequest(err));
  }
}
