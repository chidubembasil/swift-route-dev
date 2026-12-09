import { randomBytes } from 'node:crypto';

export function generateTrackingNumber(): string {
    const year = new Date().getFullYear();

    const randomCode = randomBytes(4)
        .toString('hex')
        .toUpperCase()
        .slice(0, 6);

    return `SR-${year}-${randomCode}`;
}