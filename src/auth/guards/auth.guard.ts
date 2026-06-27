import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { SupabaseService } from '../../supabase/supabase.service';

type AuthUser = {
  id: string;
  email?: string;
};

type AuthRequest = {
  cookies?: {
    access_token?: string;
  };
  headers: {
    authorization?: string;
  };
  user?: AuthUser;
};

// type AuthRequest = Request & {
//   user?: AuthUser;
// };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly supabaseService: SupabaseService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<AuthRequest>();

    const authHeader = req.headers.authorization;

    const token =
      req.cookies?.access_token ??
      (typeof authHeader === 'string'
        ? authHeader.replace('Bearer ', '')
        : undefined);

    if (!token) {
      throw new UnauthorizedException();
    }

    const supabase = this.supabaseService.getClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token);

    if (error || !user) {
      throw new UnauthorizedException('incorrect token');
    }

    req.user = {
      id: user.id,
      email: user.email,
    };

    return true;
  }
}
