import { publishMessage } from '../services/publisher.services.js';

export function registerHandlers(socket) {
  console.log(`connted : ${socket.id}`);

  socket.on('join_room', async (roomId, ack) => {
    if (typeof roomId !== 'string' || !roomId.trim()) {
      ack?.({ ok: false, error: 'roomId is required' });
      return;
    }
    await socket.join(roomId.trim());
    ack?.({ ok: true, roomId: roomId.trim() });
  });

  socket.on('send_message', async (payload, ack) => {
    if (!payload?.text || !payload?.roomId) {
      ack?.({ ok: false, error: 'roomId and text are required' });
      return;
    }
    try {
      const count = await publishMessage({
        roomId: payload.roomId,
        text: payload.text,
        sender: socket.id,
        sentAt: new Date().toISOString(),
      });
      ack?.({ ok: true, subscribers: count });
    } catch (err) {
      ack?.({ ok: false, error: err.message });
    }
  });
}
