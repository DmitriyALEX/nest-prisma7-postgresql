import { Injectable } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import type { WebSocketLikeConstructor } from '@supabase/realtime-js';
import { WebSocket } from 'ws';

const WebSocketTransport = WebSocket as unknown as WebSocketLikeConstructor;

@Injectable()
export class SupabaseService {
  private readonly client = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      realtime: {
        transport: WebSocketTransport,
      },
    },
  );

  getClient() {
    return this.client;
  }
}
