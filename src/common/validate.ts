import { BadRequestException, HttpException, Logger } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

const log = new Logger('Socket');

// Socket.IO handlers don't go through the HTTP ValidationPipe, so they check their payload with this.
export async function check<T extends object>(cls: new () => T, body: unknown): Promise<T> {
  const obj = plainToInstance(cls, body ?? {});
  const errors = await validate(obj, { whitelist: true });
  if (errors.length) {
    throw new BadRequestException(errors.flatMap((e) => Object.values(e.constraints ?? {})));
  }
  return obj;
}

// What a socket event sends back through the acknowledgement:
//   success  { ok: true, ...result }
//   failure  { ok: false, error: "a message that is safe to show" }
export async function wsReply<T extends object>(fn: () => Promise<T>) {
  try {
    return { ok: true, ...(await fn()) };
  } catch (e) {
    if (e instanceof HttpException) {
      const r = e.getResponse() as string | { message?: string | string[] };
      const m = typeof r === 'string' ? r : r.message;
      return { ok: false, error: Array.isArray(m) ? m.join(', ') : (m ?? e.message) };
    }
    log.error(e instanceof Error ? e.stack : String(e));
    return { ok: false, error: 'Something went wrong. Please try again.' };
  }
}
