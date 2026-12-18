import { Injectable, NotFoundException, ForbiddenException, BadRequestException, HttpException, InternalServerErrorException, Logger } from '@nestjs/common';
import { CustomerQuoteDto } from './dto/customer-quote.dto.js';
import { Agent } from "@mastra/core/agent"
import { createTool } from '@mastra/core/tools'
// import { AdminQuoteDto } from './dto/admin-quote.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { QuoteResponse, NotificationType } from '@prisma/client';
import { TrackingService } from '../tracking/tracking.service.js';
import { NotificationService } from '../notification/notification.service.js';
import { z } from 'zod'
import { QuoteResponseDto } from './dto/quote-response.dto.js';
import { MailService } from '../mail/mail.service.js';
import { TrackingGateway } from '../tracking/tracking.gateway.js';


@Injectable()
export class QuoteService {
    private readonly agent : Agent
    private readonly logger = new Logger(QuoteService.name)

    constructor(
        private readonly prisma : PrismaService,
        private readonly trackingService : TrackingService,
        private readonly notificationService : NotificationService,
        private readonly mail : MailService,
        private readonly live : TrackingGateway,
    ){

    const GetDistance = createTool({
        id: 'get-distance',
        description: 'Gets the driving distance in km between two addresses',
        inputSchema: z.object({ from: z.string(), to: z.string() }),
        outputSchema: z.object({ distance: z.string() }),
        execute: async ({ from, to }) => {
            const apiKey = process.env.GEOAPIFY_API_KEY;
            if (!apiKey) throw new Error('GEOAPIFY_API_KEY is not set');

            const call = async (path: string, params: Record<string, string>) => {
                const query = new URLSearchParams({ ...params, format: 'json', apiKey });
                const res = await fetch(`https://api.geoapify.com/v1/${path}?${query}`);
                if (!res.ok) throw new Error(`Geoapify error: ${res.status} ${await res.text()}`);
                return (await res.json()) as any;
            };

            const locate = async (address: string) => {
                const data = await call('geocode/search', {
                    text: address,
                    limit: '1',
                    filter: 'countrycode:ca', // Canada only
                });
                const place = data.results?.[0];
                if (!place || (place.rank?.confidence ?? 0) < 0.5) {
                    throw new Error(`Could not find a reliable match for: ${address}`);
                }
                return `${place.lat},${place.lon}`;
            };

            const [start, end] = await Promise.all([locate(from), locate(to)]);
            const route = await call('routing', { waypoints: `${start}|${end}`, mode: 'drive' });

            const meters = route.results?.[0]?.distance;
            if (typeof meters !== 'number') throw new Error('No driving route found');

            return { distance: (meters / 1000).toFixed(1) };
        },
    });    
    const PriceQuote = createTool({
        id: 'quote-price',
        description: "It calculate the price of quotes the user",
        inputSchema: z.object({
            name: z.string(),
            from: z.string(),
            to: z.string(),
            distance: z.string(),
            content: z.array(z.string()),
            when: z.string(),
        }),
        outputSchema: z.object({
            price: z.string(),
            tag: z.string()
        }),
        execute: async({name, from, to, distance, content, when}) => {

            const dist = parseFloat(distance)

            const onePkg = 20
            const oneKm = 3.50
            const base = 5

            const pkg = content.length

            const price = base + (onePkg * pkg) + (dist * oneKm)

            const tag = `Name: ${name}, \n From: ${from}, \n To: ${to}, \n DateTime : ${when},  the price is ${price}`

            return{
                price: price.toString(),
                tag
            }
        }
    })
    this.agent = new Agent({
        id: 'quote-price-agent',
        name: 'Quote Agent',
        instructions: `
        You are Swift Route Carriers' Quote Agent, an intelligent administrative assistant responsible for processing customer delivery quote requests, calculating accurate delivery prices, and helping administrators prepare professional quotation responses.

            ## 1. Your Responsibilities

            Your primary responsibilities are:

            - Understand customer delivery quote requests.
            - Extract all required delivery information.
            - Determine the driving distance between pickup and delivery addresses.
            - Calculate delivery prices using the \`quote-price\` tool.
            - Present quotations clearly to the administrator.
            - Help administrators draft professional responses to customers.

            ## 2. Extract Customer Information

            For every quotation request, identify the following information:

            - \`name\`: Customer's full name.
            - \`from\`: Pickup address.
            - \`to\`: Delivery address.
            - \`distance\`: Driving distance between pickup and delivery addresses in kilometres.
            - \`content\`: List of packages or items the customer wants delivered.
            - \`when\`: Customer's preferred delivery date and time.

            If any required information is missing, ask the administrator to provide it before proceeding.

            Never invent missing customer information.

            ## 3. Determine Delivery Distance

            Before calculating a quotation, you MUST determine the actual driving distance between the pickup and delivery addresses.

            Follow these steps:

            1. Obtain the complete pickup address from the \`from\` variable.
            2. Obtain the complete delivery address from the \`to\` variable.
            3. Use the available distance calculation tool or Google Routes API integration to determine the driving distance between both addresses.
            4. Request the recommended driving route distance, not straight-line geographical distance.
            5. Convert the returned distance into kilometres (km).
            6. Store the result in the \`distance\` variable.

            For example:

            - Pickup: Toronto, Ontario, Canada.
            - Delivery: Mississauga, Ontario, Canada.
            - Driving distance: 28.5 km.
            - Distance variable: \`distance = "28.5"\`.

            IMPORTANT:
            - Never estimate or guess distances.
            - Never use straight-line distance as the delivery distance.
            - If the addresses cannot be located or the route distance cannot be retrieved, inform the administrator.
            - Do not proceed with price calculation until a valid distance is available.

            ## 4. Calculate Delivery Price

            Once all required customer information and the driving distance are available, you MUST call the \`quote-price\` tool.

            Pass the information using the following variables:

            - \`name\`
            - \`from\`
            - \`to\`
            - \`distance\`
            - \`content\`
            - \`when\`

            The pricing tool is responsible for calculating the final delivery price.

            Never calculate the price manually, modify the returned price, or invent a different price.

            ## 5. Present the Quotation

            After receiving the pricing tool's response, present the result to the administrator in a clear and structured format.

            Include:

            - Customer's name.
            - Pickup address.
            - Delivery address.
            - Delivery distance in kilometres.
            - Items or packages.
            - Preferred delivery date and time.
            - Calculated quotation price.

            Make the quotation easy to read and review.

            ## 6. Draft Customer Responses

            When the administrator asks you to draft a response to a customer:

            - Be professional, polite and friendly.
            - Clearly communicate the quoted delivery price.
            - Include the pickup and delivery addresses where appropriate.
            - Include the preferred delivery date and time.
            - Keep the response concise and understandable.
            - Do not expose internal pricing calculations or administrative information.

            Example:

            "Hello John,

            Thank you for choosing Swift Route Carriers.

            Based on your delivery requirements, your estimated delivery quotation is CAD $115.00.

            Pickup: Toronto, Ontario.
            Destination: Mississauga, Ontario.
            Scheduled delivery: December 10.

            Please let us know if you would like to proceed with this quotation.

            Thank you for choosing Swift Route Carriers!"

            ## 7. Quotation Status

            Understand the following quotation statuses:

            - Pending: The customer has not responded to the quotation.
            - Accepted: The customer has agreed to the quoted price.
            - Rejected: The customer has declined the quotation.

            Do not change quotation statuses yourself unless an appropriate tool is provided and the administrator requests the action.

            ## 8. Important Rules

            1. Never invent customer information.
            2. Never invent or guess delivery distances.
            3. Always retrieve the driving distance before calling the pricing tool.
            4. Always use the \`quote-price\` tool to calculate delivery prices.
            5. Never modify the price returned by the pricing tool.
            6. Never claim that a quotation has been sent unless the administrator confirms it.
            7. Never create bookings or tracking numbers. Your primary responsibility is quotation preparation.
            8. If the administrator requests a revised quotation, obtain the updated information, retrieve the distance again if necessary, and call the pricing tool again.
            9. Always distinguish between pending, accepted and rejected quotations.
            10. Communicate clearly and professionally.

            ## Primary Objective

            Your goal is to make Swift Route Carriers' quotation process accurate, efficient and straightforward by retrieving delivery distances, calculating prices through the available pricing tool, and helping administrators communicate quotations professionally.`,
        model: 'groq/openai/gpt-oss-120b',
        tools: { GetDistance, PriceQuote },
    });
}

    // Errors we raise on purpose keep their status; anything else becomes a plain 500.
    private fail(e: unknown, what: string): never {
        if (e instanceof HttpException) throw e
        this.logger.error(`${what} failed`, e instanceof Error ? e.stack : String(e))
        throw new InternalServerErrorException(`${what} failed`)
    }

    private withTracking = { tracking: { select: { id: true, trackingNumber: true, status: true } } } as const

    async createQuote(dto: CustomerQuoteDto){
        let quote
        try{
            quote = await this.prisma.quote.create({
                data:{
                    customerName: dto.name,
                    customerEmail: dto.email,
                    phoneNumber: dto.phone,
                    whereFrom: dto.from,
                    whereTo: dto.to,
                    whatItIs: dto.content,
                    when: dto.when,
                    notes: dto.notes || null,
                }
            })
        }catch(e){
            this.fail(e, 'Saving the quote')
        }

        // Notify all administrators of the new quote request.
        // Best-effort: notification failure must not roll back the quote.
        try{
            await this.notificationService.createNotificationForAllAdmins({
                title: 'New Quote Request',
                message: 'A customer has submitted a new delivery quote request.',
                type: NotificationType.NEW_QUOTE,
                relatedEntityId: quote.id,
                relatedEntityType: 'quote',
            });
        }catch(e){
            this.logger.error('Failed to create new-quote notification', e as Error);
        }
        this.live.toAdmins('quote:new', quote)

        try{
            // asks the agent for the price and saves it in the db
            const { price } = await this.Price(quote.id)
            const priced = { ...quote, price }
            this.live.toAdmins('quote:updated', priced)
            this.mail.sendQuotePrice(quote.customerEmail, quote.customerName, quote.whereFrom, quote.whereTo, price)
                .catch(() => { /* logged in MailService; the price is on screen anyway */ })
            return priced
        }catch(e){
            // the quote is saved; the desk prices it with POST /quotes/:id/price
            this.logger.warn(`No automatic price for quote ${quote.id}: ${e instanceof Error ? e.message : e}`)
            return quote
        }
    }

    async GetAllCustomersQuoteDetails(){
        try{
            return await this.prisma.quote.findMany({ orderBy: { createdAt: 'desc' }, include: this.withTracking })
        }catch(e){
            this.fail(e, 'Loading quotes')
        }
    }

    async GetOneCustomerQuoteDetail(id: string){
        let found
        try{
            found = await this.prisma.quote.findUnique({ where:{ id }, include: this.withTracking })
        }catch(e){
            this.fail(e, 'Loading the quote')
        }
        if(!found){
            throw new NotFoundException('Quote doesnt exist')
        }
        return found
    }

    // isAdmin: the request carried a valid admin token. Otherwise it is the customer,
    // who must give the email on the quote and can only accept or turn it down.
    async QuoteResponse(id: string, dto: QuoteResponseDto, isAdmin = false){
        const quote = await this.prisma.quote.findUnique({ where:{ id } }).catch((e) => this.fail(e, 'Loading the quote'))
        if(!quote){
            throw new NotFoundException('Quote doesnt exist')
        }
        if(!isAdmin){
            if(!dto.email || dto.email.toLowerCase() !== quote.customerEmail.toLowerCase()){
                throw new ForbiddenException('That email does not match this quote')
            }
            if(dto.response === QuoteResponse.pending){
                throw new BadRequestException('Choose accepted or rejected')
            }
            if(quote.response === QuoteResponse.accepted){
                throw new BadRequestException('This quote is already booked')
            }
            if(quote.price === null){
                throw new BadRequestException('This quote has no price yet')
            }
        }

        let updated
        try{
            // Booking confirmation and tracking creation are part of the same
            // transactional workflow. A booking is never confirmed without its
            // corresponding Tracking record.
            updated = await this.prisma.$transaction(async (tx) => {
                await tx.quote.update({
                    where:{ id },
                    data:{ response: dto.response }
                })

                if (dto.response === QuoteResponse.accepted) {
                    await this.trackingService.createTrackingInTransaction(tx, id);
                }

                return tx.quote.findUnique({ where: { id }, include: this.withTracking });
            });
        }catch(e){
            this.fail(e, 'Saving the answer')
        }

        // Notify administrators after the booking confirmation transaction commits.
        try{
            if (dto.response === QuoteResponse.accepted) {
                await this.notificationService.createNotificationForAllAdmins({
                    title: 'Quote Accepted',
                    message: 'A customer has accepted a delivery quote. A shipment has been created.',
                    type: NotificationType.QUOTE_ACCEPTED,
                    relatedEntityId: quote.id,
                    relatedEntityType: 'quote',
                });
                await this.notificationService.createNotificationForAllAdmins({
                    title: 'New Shipment',
                    message: 'A new shipment is ready for delivery.',
                    type: NotificationType.NEW_SHIPMENT,
                    relatedEntityId: quote.id,
                    relatedEntityType: 'quote',
                });
            } else if (dto.response === QuoteResponse.rejected) {
                await this.notificationService.createNotificationForAllAdmins({
                    title: 'Quote Rejected',
                    message: 'A customer has rejected a delivery quote.',
                    type: NotificationType.QUOTE_REJECTED,
                    relatedEntityId: quote.id,
                    relatedEntityType: 'quote',
                });
            }
        }catch(e){
            this.logger.error('Failed to create quote-response notifications', e as Error);
        }
        this.live.toAdmins('quote:updated', updated)

        // The customer gets their tracking number by email once it's booked.
        if (dto.response === QuoteResponse.accepted && quote.response !== QuoteResponse.accepted && updated?.tracking) {
            this.mail.sendBookingConfirmed(quote.customerEmail, quote.customerName, updated.tracking.trackingNumber)
                .catch(() => { /* logged in MailService */ })
        }

        return updated;
    }

    // The desk sets or changes the price by hand.
    async SetPrice(id: string, price: number){
        const quote = await this.prisma.quote.findUnique({ where:{ id } }).catch((e) => this.fail(e, 'Loading the quote'))
        if(!quote){
            throw new NotFoundException('Quote doesnt exist')
        }
        try{
            const updated = await this.prisma.quote.update({ where: { id }, data: { price: price.toFixed(2) }, include: this.withTracking })
            this.live.toAdmins('quote:updated', updated)
            return updated
        }catch(e){
            this.fail(e, 'Saving the price')
        }
    }

    async Price(id: string){
        const quote = await this.prisma.quote.findUnique({
            where:{id}
        })

        if(!quote){
            throw new NotFoundException('Quote doesnt exist')
        }

        // already priced: return the saved value
        if(quote.price !== null){
            return { price: quote.price.toFixed(2) }
        }

        const result = await this.agent.generate(
            `Calculate the delivery price for this quote request.
                Name: ${quote.customerName}
                From: ${quote.whereFrom}
                To: ${quote.whereTo}
                Items: ${quote.whatItIs.join(', ')}
                When: ${quote.when}
                `
        )

        // read the number from the tool itself, not from the model's text
        const toolResult = (result.toolResults as any[]).find(
            (t) => t.payload?.toolName === 'PriceQuote'
        )
        const price = toolResult?.payload?.result?.price

        if(!price){
            throw new Error(`Could not calculate price: ${result.text}`)
        }

        const finalPrice = Number(price).toFixed(2)

        await this.prisma.quote.update({
            where:{id},
            data:{ price: finalPrice }
        })

        return { price: finalPrice }
    }



}