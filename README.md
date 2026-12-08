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



## Swift Route API

HTTP lives under `/api` (Swagger at `/api/docs`). Socket.IO runs on the same host and port, default namespace.
Copy `.env.example` to `.env` for local runs; on Render the same names go in the Environment tab.

### Who can call it (CORS)

One list, used by HTTP and Socket.IO: `src/common/cors.ts`. It allows the Lovable site, `https://carrier-site-alpha.vercel.app`
and localhost. Add more (the `.ca` domain, a Vercel preview) with `CORS_ORIGINS="https://a.com,https://b.com"`. No restart of code needed, only of the service.

### HTTP

| Method | Path | Who | Body / result |
|---|---|---|---|
| POST | `/api/quotes` | public (10 a minute per visitor) | `CustomerQuoteDto` → `{ id, response, createdAt }` |
| GET | `/api/quotes` | admin | all quotes, newest first |
| GET | `/api/quotes/:id` | admin | one quote, 404 if missing |
| POST | `/api/quotes/:id/response` | admin | `{ response: "accepted" \| "rejected" \| "pending" }` → the quote |
| POST | `/api/quotes/:id/price` | admin | `{ price: "709.00" }` → the quote |
| GET | `/api/contact` | admin | all contact messages, newest first, with their replies |
| POST | `/api/contact/reply` | admin | `{ email, subject, message, contactId? }` → `{ id, sent: true }`. Emails the customer. |
| POST | `/api/auth/request-otp` | public (5 a minute) | `{ email }` → emails a 6-digit code to admins |
| POST | `/api/auth/login` | public (5 a minute) | `{ email, password, code }` → `{ accessToken, refreshToken }` |
| POST | `/api/auth/refresh` | public (5 a minute) | `{ refreshToken }` → a new pair |
| POST | `/api/auth/logout` | admin | `{ refreshToken }` |

"admin" means the header `Authorization: Bearer <accessToken>`. Bodies are checked against their DTOs and unknown fields are dropped.
Errors come back as normal HTTP errors (`400` with the list of problems, `401`, `404`); database details are never sent.

`CustomerQuoteDto`: `{ name, email, phone, from, to, content: string[], when }`. `from`/`to` are full addresses.
`content` is the loads, then optional `"Details: ..."`, `"Rush, under 4 hours"`, `"Notes: ..."` lines from the website.

A new quote is saved straight away. A suggested price (`src/quotes/pricing.ts`: base + per package + per km, with the
driving distance from Geoapify) is filled in a few seconds later; if an address can't be found, the price stays empty for an admin to set.

### Socket.IO

- **Customers** connect with no auth.
- **Admins** connect with `io(URL, { auth: { token: accessToken } })` and join the `admins` room. A bad token is disconnected.

| Event | Direction | Who | Payload → acknowledgement |
|---|---|---|---|
| `createContact` | client → server | anyone | `{ name, email, phone?, subject, message }` → `{ ok: true, id }` or `{ ok: false, error }` |
| `createQuote` | client → server | anyone | `CustomerQuoteDto` → `{ ok: true, id, response, createdAt }` or `{ ok: false, error }` |
| `findAllQuotes` | client → server | admin | → all quotes |
| `findOneQuote` | client → server | admin | quote id → `{ ok, ...quote }` |
| `quoteResponse` | client → server | admin | `{ id, response }` → `{ ok, ...quote }` |
| `contact:new` | server → admins | | the saved contact row |
| `quote:new` | server → admins | | the saved quote |
| `quote:updated` | server → admins | | the quote after a price or status change |

### Email

Sent with Resend from `MAIL_FROM`. That must be an address on a domain verified in Resend; with the default test sender,
Resend only delivers to the Resend account owner's own inbox.

### Admins

`npx prisma db seed` creates admins from `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` (and `SEED_ADMIN2_*`). Passwords are never kept in the repo.

### Not done yet

- Tracking (`src/tracking`) is still the Nest starter: its socket events return placeholder text.
- A customer can't accept or reject a price themselves yet. That needs a signed link per quote, so `quoteResponse` is admin-only for now.
