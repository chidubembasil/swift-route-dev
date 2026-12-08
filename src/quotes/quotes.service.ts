import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CustomerQuoteDto } from './dto/customer-quote.dto.js';
import { QuoteResponseDto } from './dto/quote-response.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { AdminEvents } from '../realtime/admin-events.service.js';
import { drivingKm, priceFor } from './pricing.js';

const notFound = (e: unknown) =>
    e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2025';

@Injectable()
export class QuotesService {
    private readonly log = new Logger(QuotesService.name);

    constructor(
        private readonly prisma : PrismaService,
        private readonly events : AdminEvents,
    ){}

    // A customer asks for a quote. Saved straight away; the suggested price is worked out after,
    // so the customer never waits on the distance lookup. Returns only what the customer needs.
    async createQuote(dto: CustomerQuoteDto){
        const quote = await this.prisma.quote.create({
            data:{
                customerName: dto.name,
                customerEmail: dto.email,
                phoneNumber: dto.phone,
                whereFrom: dto.from,
                whereTo: dto.to,
                whatItIs: dto.content,
                when: dto.when
            }
        })
        this.events.emit('quote:new', quote)
        void this.suggestPrice(quote.id, dto)
        return { id: quote.id, response: quote.response, createdAt: quote.createdAt }
    }

    // Fills in the price from the driving distance. If the address can't be found, the price stays empty for an admin to set.
    private async suggestPrice(id: string, dto: CustomerQuoteDto){
        try{
            const km = await drivingKm(dto.from, dto.to)
            const updated = await this.prisma.quote.update({ where: { id }, data: { price: priceFor(km, dto.content) } })
            this.events.emit('quote:updated', updated)
        }catch(e){
            this.log.warn(`No price for quote ${id}: ${e instanceof Error ? e.message : e}`)
        }
    }

    //to get all customers quote (newest first)
    GetAllCustomersQuoteDetails(){
        return this.prisma.quote.findMany({ orderBy: { createdAt: 'desc' } })
    }

    //To get a customers quote
    async GetOneCustomerQuoteDetail(id: string){
        const found = await this.prisma.quote.findUnique({ where:{id} })
        if(!found) throw new NotFoundException('Quote not found')
        return found
    }

    //quote response accept, reject or pending(default)
    async QuoteResponse(id: string, dto: QuoteResponseDto){
        try{
            const updated = await this.prisma.quote.update({ where:{ id }, data:{ response: dto.response } })
            this.events.emit('quote:updated', updated)
            return updated
        }catch(e){
            if (notFound(e)) throw new NotFoundException('Quote not found')
            throw e
        }
    }

    //admin sets the price
    async SetPrice(id: string, price: string){
        try{
            const updated = await this.prisma.quote.update({ where:{ id }, data:{ price } })
            this.events.emit('quote:updated', updated)
            return updated
        }catch(e){
            if (notFound(e)) throw new NotFoundException('Quote not found')
            throw e
        }
    }
}
