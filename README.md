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
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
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



## WebSocket API

Socket.IO, same host and port as the HTTP API (default namespace).

### Connecting

- **Customers:** connect with no auth.
- **Admins:** connect with a valid admin JWT:
  `io(URL, { auth: { token: adminJwt } })`
  Invalid tokens are disconnected immediately.

### Events

| Event | Direction | Who | Payload |
|---|---|---|---|
| `createContact` | client → server | customer | `{ name, email, phone, subject, message }` |
| `contact:new` | server → client | admins only | saved contact row (`id`, `name`, `email`, `phoneNumber`, `subject`, `message`, `createdAt`) |

`createContact` replies with an acknowledgement string on success.

### Replying

Admins reply over HTTP using the contact `id` from `contact:new`; the reply is emailed to the customer.





# WebSocket Gateways: Quotes and Contacts

Real-time API built with NestJS and Socket.IO. It handles customer quote requests and contact form submissions for the frontend at `https://swift-van-ventures.lovable.app`.

## Overview

| Gateway | Purpose | Service |
| --- | --- | --- |
| `QuotesGateway` | Create, view and respond to quotes | `QuotesService` |
| `ContactsGateway` | Receive contact form submissions | `ContactsService` |

Neither gateway sets a port or namespace, so both use the default namespace (`/`) on the application's HTTP server.

## Connecting

```bash
npm install socket.io-client
```

```typescript
import { io } from 'socket.io-client';

const socket = io('https://YOUR_API_URL');

socket.on('connect', () => console.log('Connected:', socket.id));
socket.on('exception', (error) => console.error(error));
```

Handler return values come back through the Socket.IO acknowledgement callback (the last argument of `emit`).

## Events

| Event | Access | Payload | Service method |
| --- | --- | --- | --- |
| `createQuote` | Public | `CustomerQuoteDto` | `createQuote(dto)` |
| `findAllQuotes` | Admin (`WsAuthGuard`) | None | `GetAllCustomersQuoteDetails()` |
| `findOneQuote` | Admin (`WsAuthGuard`) | Quote ID (string) | `GetOneCustomerQuoteDetail(id)` |
| `quoteResponse` | Public | See Known Issues | `QuoteResponse(id, dto)` |
| `createContact` | Public | `ContactDto` | `contactDetails(dto)` |

### createQuote

Creates a quote for a customer. The payload must match `CustomerQuoteDto` (`quotes/dto/customer-quote.dto.ts`).

| Payload field | Saved as |
| --- | --- |
| `name` | `customerName` |
| `email` | `customerEmail` |
| `phone` | `phoneNumber` |
| `from` | `whereFrom` |
| `to` | `whereTo` |
| `content` | `whatItIs` |
| `when` | `when` |

```typescript
socket.emit(
  'createQuote',
  {
    name: 'Customer name',
    email: 'customer@example.com',
    phone: '12345678901',
    from: 'Pickup location',
    to: 'Destination',
    content: 'Item description',
    when: 'DATE_IN_THE_FORMAT_YOUR_DTO_EXPECTS',
  },
  (response) => console.log(response),
);
```

On success the service currently returns nothing. On failure it returns an `Error: ...` string.

### findAllQuotes (admin)

```typescript
socket.emit('findAllQuotes', {}, (quotes) => console.log(quotes));
```

Returns every quote, or an `Error: ...` string if the query fails.

### findOneQuote (admin)

```typescript
socket.emit('findOneQuote', 'QUOTE_ID', (quote) => console.log(quote));
```

The service currently returns nothing when the quote is found (see Known Issues). If it is not found, it returns an `Error: ...` string.

### quoteResponse

Lets a customer respond to a quoted price. It takes a quote ID and a `QuoteResponseDto`. The current handler cannot receive these separately (see Known Issues).

### createContact

Submits the contact form.

```typescript
socket.emit(
  'createContact',
  {
    name: 'basil',
    email: 'basil@gmail.com',
    phone: '12345678901',
    subject: 'Swift Price',
    message: 'The price is moderate',
  },
  (response) => console.log(response),
);
```

## Authentication

`findAllQuotes` and `findOneQuote` are protected by `WsAuthGuard` (`auth/ws-auth.guard.ts`). How the client must send its credentials depends on that guard's implementation.

## Connection Logging

`ContactsGateway` logs each new connection's `socket.id` and connection status. Because both gateways share the default namespace, this includes clients that only use quote events.

## Known Issues

1. **`quoteResponse` arguments are wrong.** Both parameters use `@MessageBody()`, so `id` and `dto` each receive the entire payload. A fix is to use `@MessageBody('id') id: string` and `@MessageBody('dto') dto: QuoteResponseDto`, then send `{ id, dto }`.
2. **Contacts CORS origin is malformed.** It has a leading space and a trailing slash. It should be `https://swift-van-ventures.lovable.app`. Since both gateways share a server, keep their CORS settings identical.
3. **`quoteResponse` has no authentication.** Unless the service checks ownership, anyone with a quote ID can respond to it.
4. **No validation is visible on either gateway.** DTO rules need a `ValidationPipe` applied to the gateways, for example with `@UsePipes`. Global HTTP setup should not be relied on for this.
5. **Swagger does not document WebSocket events.** The decorators on `createContact` will not produce a usable API entry. The "ok" example is really the request payload, and the unauthorized response does not apply because the event has no guard.
6. **`findOneQuote` never returns the quote.** `GetOneCustomerQuoteDetail` needs `return found;` after the not-found check.
7. **`createQuote` returns nothing on success.** Return the created `quote`, or a confirmation with its ID, since the customer needs an ID to respond later.
8. **`QuoteResponse` is missing from the service shown.** The gateway calls it, so the build will fail unless it is defined.
9. **Service name mismatch.** The gateway imports `QuotesService`, but the service shown exports `QuoteService`.
10. **Errors are returned as normal responses.** Clients receive them through the acknowledgement, not the `exception` event, and they may expose database details. Throw `WsException` with a safe message instead.