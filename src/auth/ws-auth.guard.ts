import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { WsException } from '@nestjs/websockets';
import { JwtService } from '@nestjs/jwt';
import type { Socket } from 'socket.io';

@Injectable()
export class WsAuthGuard implements CanActivate {
    constructor(private readonly jwt: JwtService){}

    async canActivate(context: ExecutionContext){
        const client = context.switchToWs().getClient<Socket>();
        const token = client.handshake.auth?.token as string | undefined;

        if(!token){
        throw new WsException('Unauthorized');
        }
        try{
            const payload = await this.jwt.verifyAsync(token);
            client.data.user = { id: payload.sub, email: payload.email };
            return true;
        }catch(e){
            throw new WsException('Token has expired or is invalid ' + e);
        }
    }
}