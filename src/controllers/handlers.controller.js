import { publishMessage } from '../services/publisher.services.js';

export function registerHandlers(socket) {
  const { userId } = socket.data;
  socket.join(`user:${userId}`);

  socket.on('channel:join', async ({ slug, channelId }, ack) => {
    if (!slug || !channelId) {
      ack?.({ ok: false, error: 'slug and channelId are required' });
      return;
    }
    try {
      const token = jwt.sign(
        { userId, role: 'user' },
        EnvConfiguration.INTERNAL_SECRET,
        { expiresIn: '1m' }
      );
      const resp = await fetch(
        `${EnvConfiguration.BACKEND_GO_SERVICE}/workspace/${encodeURIComponent(slug)}/channels/${encodeURIComponent(channelId)}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!resp.ok) {
        ack?.({ ok: false, error: 'Forbidden' });
        return;
      }
      await socket.join(`channel:${channelId}`);
      ack?.({ ok: true });
    } catch {
      ack?.({ ok: false, error: 'Failed to verify channel access' });
    }
  });

  socket.on('channel:leave', async ({ channelId }) => {
    if (channelId) await socket.leave(`channel:${channelId}`);
  });

  socket.on('typing:start', ({ channelId }) => {
    if (channelId) {
      socket
        .to(`channel:${channelId}`)
        .emit('user:typing', { channelId, userId, isTyping: true });
    }
  });

  socket.on('typing:stop', ({ channelId }) => {
    if (channelId) {
      socket
        .to(`channel:${channelId}`)
        .emit('user:typing', { channelId, userId, isTyping: false });
    }
  });
}
