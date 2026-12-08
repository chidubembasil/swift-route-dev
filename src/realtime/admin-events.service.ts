import { Injectable } from '@nestjs/common';
import type { Server } from 'socket.io';

// Sends live events to signed-in admins only (they sit in the "admins" room).
@Injectable()
export class AdminEvents {
  server?: Server;

  emit(event: string, data: unknown) {
    this.server?.to('admins').emit(event, data);
  }
}
