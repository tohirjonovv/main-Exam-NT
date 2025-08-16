import { randomUUID, randomBytes } from 'crypto';

if (!(global as any).crypto) {
  (global as any).crypto = {
    randomUUID,
    getRandomValues: (buffer: Uint8Array) => {
      const bytes = randomBytes(buffer.length);
      buffer.set(bytes);
      return buffer;
    },
  };
}

// bu faylli ochganimi sababi crypto is not defined errorini oldini olish uchun