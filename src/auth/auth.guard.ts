import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService){}
  async canActivate(
    context: ExecutionContext,
    ){

    const req = context.switchToHttp().getRequest()
    const authHeader = req.headers['authorization']?? '';
    const [type, token] = authHeader?.split(' ') ?? [];

    if(!token || type !== 'Bearer'){
      throw new UnauthorizedException();
    }
    try{
      const payload = await this.jwt.verifyAsync(token);
      req.user = { id: payload.sub, email: payload.email };
      return true;
    }catch{
      throw new UnauthorizedException('Your session has expired. Sign in again.');
    }
  }
}
