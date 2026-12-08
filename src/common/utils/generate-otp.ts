import { randomInt } from 'node:crypto';

export const generateOtpCode = ():string =>{
    const code = randomInt(0, 1000000).toString().padStart(6, '0');
    return code;
}
generateOtpCode();