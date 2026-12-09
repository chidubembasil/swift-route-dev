# swift-route-dev

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest/master?token=abc123def456" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Support us on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Observability

In production applications, observability is essential for understanding how your system behaves, detecting issues early, and maintaining reliable performance.

[NestJS Observe](https://observe.nestjs.com) automatically instruments your NestJS application, giving you deep visibility into your system with minimal setup:

- **Distributed tracing:** Follow requests across services and understand how they flow through your system.
- **Waterfall analysis:** Visualize request execution and identify slow operations, bottlenecks, and unexpected delays.
- **Performance analysis:** Analyze application performance in real time and quickly pinpoint areas that need optimization.
- **Metrics:** Track key application and infrastructure metrics to understand system health and performance trends.
- **Logging:** Centralize and correlate logs with traces and other telemetry to make debugging easier.
- **Error tracking:** Detect errors quickly and investigate their root causes with the surrounding context.
- **SLA monitoring:** Track service-level objectives and identify when your application is approaching or exceeding defined thresholds.
- **Alarms and alerts:** Set up alerts for critical errors, performance degradation, SLA violations, and other anomalies so your team can react quickly.

To add it to this project:

```bash
$ npm install @nestjs/observe
```

Then follow the [setup guide](https://docs.nestjs.com/observability/overview) - it takes a single import and an app key.

The free plan needs no payment details and covers 300,000 events a month. You can also browse the [live demo](https://www.observe-demo.nestjs.com/dashboard) first - the whole dashboard over a busy service's data, with nothing to install.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Auto-instrument your application with [NestJS Observe](https://observe.nestjs.com). Distributed tracing, metrics, and logging made easy. Error tracking and performance monitoring for your NestJS applications.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).


## WebSocket API Documentation

The Swift Route backend exposes real-time communication over Socket.IO on the same host and port as the HTTP API, using the default namespace (`/`). The global HTTP prefix is `api`, so REST endpoints are served at `http://<host>:<port>/api/...`, while WebSocket connections use `http://<host>:<port>/`.

### Connection

- **Connection URL:** `ws://<host>:<port>` or `wss://<host>:<port>` (same origin as the API; defaults to port `3000` via the `PORT` env variable).
- **Namespace:** default (`/`). No custom namespace is used.
- **Transport:** `websocket` with `polling` fallback (`allowUpgrades: true`).
- **CORS:** restricted to `https://swift-van-ventures.lovable.app` with credentials enabled.
- **Reconnection:** Socket.IO client handles automatic reconnection; clients must re-subscribe to rooms after a reconnect.

Install the client:

```bash
npm install socket.io-client
```

### Authentication

Only administrators are authenticated on WebSocket connections. The admin JWT (obtained from `POST /api/auth/login`) must be sent with the connection:

```typescript
import { io } from 'socket.io-client';

const socket = io('https://YOUR_API_URL', {
  auth: { token: '<admin_jwt>' },
});
```

- The `TrackingGateway.handleConnection` verifies the JWT. On success it attaches `client.data.user = { id, email }` and places the client in the `admins` room.
- Invalid or missing tokens leave `client.data.user` unset; such clients cannot join admin-only rooms.
- Customers do not authenticate via JWT. Instead, they join a shipment room statelessly by presenting the tracking number plus the customer email on the quote (verified against the database).

### Resources, Rooms and Events

All rooms use the prefix `shipment:{trackingId}` for shipment tracking and `admin:notifications` for administrator notifications.

| Resource | Room | Event | Direction | Purpose | Auth required |
|---|---|---|---|---|---|
| Shipment tracking | `shipment:{trackingId}` | `joinShipment` | client → server | Subscribe to a shipment's real-time updates | Admin (JWT) or customer (trackingNumber + customerEmail) |
| Shipment tracking | `shipment:{trackingId}` | `leaveShipment` | client → server | Leave a shipment room | Same as join |
| Shipment tracking | `shipment:{trackingId}` | `tracking:status_updated` | server → client | New shipment status broadcast | Subscribers of the room |
| Shipment tracking | `shipment:{trackingId}` | `tracking:location_updated` | server → client | New courier GPS coordinates broadcast | Subscribers of the room |
| Shipment tracking | — | `joined` | server → client | Acknowledgement of a successful room join | — |
| Shipment tracking | — | `left` | server → client | Acknowledgement of leaving a room | — |
| Admin notifications | `admin:notifications` | `joinAdminNotifications` | client → server | Subscribe to admin notifications | Admin (JWT) |
| Admin notifications | `admin:notifications` | `admin:notification:new` | server → client | New notification broadcast | Subscribers of the `admin:notifications` room |
| Admin notifications | — | `joined` | server → client | Acknowledgement of joining `admin:notifications` | — |
| General | — | `error` | server → client | Error response (e.g. auth/validation failure) | — |

#### Shipment tracking: `joinShipment`

Admins (authenticated) send `{ trackingId }` where `trackingId` is the internal tracking UUID. Customers (unauthenticated) send `{ trackingNumber, customerEmail }`; the server verifies the email matches the quote on the tracking record before allowing the join.

```typescript
// Admin
socket.emit('joinShipment', { trackingId: '<tracking_uuid>' });

// Customer
socket.emit('joinShipment', {
  trackingNumber: 'SR-2026-ABCDEF',
  customerEmail: 'john.doe@example.com',
});
```

Server payloads:

`tracking:status_updated`:
```json
{
  "trackingId": "<tracking_uuid>",
  "trackingNumber": "SR-2026-ABCDEF",
  "status": "out_for_delivery",
  "deliveredAt": null,
  "description": "Out for delivery",
  "isCorrection": false,
  "updatedAt": "2026-12-10T14:30:00.000Z"
}
```

`tracking:location_updated`:
```json
{
  "trackingId": "<tracking_uuid>",
  "trackingNumber": "SR-2026-ABCDEF",
  "latitude": 43.6532,
  "longitude": -79.3832,
  "accuracyMeters": 5.0,
  "speedKph": 42.5,
  "heading": 180,
  "recordedAt": "2026-12-10T14:30:00.000Z",
  "courierId": "<admin_uuid>"
}
```

#### Admin notifications: `joinAdminNotifications`

Authenticated admins join the `admin:notifications` room to receive real-time notifications.

```typescript
socket.emit('joinAdminNotifications', {});
```

Server payload — `admin:notification:new`:
```json
{
  "id": "<notification_uuid>",
  "title": "New Quote Request",
  "message": "A customer has submitted a new delivery quote request.",
  "type": "NEW_QUOTE",
  "relatedEntityId": "<quote_uuid>",
  "relatedEntityType": "quote",
  "isRead": false,
  "createdAt": "2026-12-10T14:30:00.000Z"
}
```

Supported notification types: `NEW_QUOTE`, `QUOTE_ACCEPTED`, `QUOTE_REJECTED`, `NEW_BOOKING`, `NEW_SHIPMENT`, `SHIPMENT_STATUS_UPDATED`, `SHIPMENT_DELIVERED`.

### Client Examples

#### Administrator — connect and receive notifications

```typescript
import { io } from 'socket.io-client';

const socket = io('https://api.swiftroute.example', {
  auth: { token: adminJwt },
  transports: ['websocket', 'polling'],
});

socket.on('connect', () => {
  console.log('Connected:', socket.id);
  socket.emit('joinAdminNotifications', {});
});

socket.on('admin:notification:new', (notification) => {
  console.log('New notification:', notification);
  // Update the UI badge/count and prepend to the notification list
});

socket.on('disconnect', (reason) => {
  console.log('Disconnected:', reason);
  // On reconnect, re-emit joinAdminNotifications and re-fetch persisted notifications via GET /api/admin/notifications
});

socket.on('error', (err) => {
  console.error('Socket error:', err);
});
```

#### Customer — subscribe to a shipment tracking room

```typescript
import { io } from 'socket.io-client';

const socket = io('https://api.swiftroute.example', {
  transports: ['websocket', 'polling'],
});

socket.on('connect', () => {
  socket.emit('joinShipment', {
    trackingNumber: 'SR-2026-ABCDEF',
    customerEmail: 'john.doe@example.com',
  });
});

socket.on('tracking:status_updated', (update) => {
  console.log('Status:', update.status);
});

socket.on('tracking:location_updated', (location) => {
  // Update the courier marker on the map
  console.log('Location:', location.latitude, location.longitude);
});

socket.on('joined', (ack) => {
  console.log('Joined room:', ack.room);
});

socket.on('error', (err) => {
  console.error('Error:', err.message);
});
```

#### Reconnect and resubscribe

After a reconnect, room membership is lost. Re-subscribe and re-fetch persisted data:

```typescript
socket.on('reconnect', () => {
  // Re-join rooms
  socket.emit('joinAdminNotifications', {}); // admin only
  // socket.emit('joinShipment', { trackingNumber, customerEmail }); // customer
  // Re-fetch persisted notifications from the REST API
  // fetch('/api/admin/notifications', { headers: { Authorization: `Bearer ${adminJwt}` } });
});
```

### Required Environment Variables

| Variable | Purpose | Default |
|---|---|---|
| `PORT` | HTTP/Socket.IO server port | `3000` |
| `DATABASE_URL` | PostgreSQL connection string | — (required) |
| `JWT_ACCESS_SECRET` | Secret for signing/verifying admin access JWTs | — (required) |

Socket.IO CORS origin is fixed in `src/main.ts` to `https://swift-van-ventures.lovable.app`.

### Implementation Notes

- Both `TrackingGateway` and `NotificationGateway` share a single Socket.IO server instance; no duplicate server is created.
- Notifications are persisted to PostgreSQL (`notifications` table) so administrators receive them even when offline. On reconnect, clients retrieve persisted notifications via `GET /api/admin/notifications`.
- Broadcasts (`tracking:status_updated`, `tracking:location_updated`, `admin:notification:new`) are emitted only after the corresponding database transaction commits successfully.
- Administrators can only access their own notifications; read/unread state is stored per administrator.
