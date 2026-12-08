import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { CustomerQuoteDto } from '../quotes/dto/customer-quote.dto.js';
import { AdminQuoteDto } from '../quotes/dto/admin-quote.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class QuoteService {
    constructor(
        private readonly prisma : PrismaService
    ){}

    async createQuote(dto: CustomerQuoteDto){
        try{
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
            if(!quote){
                throw new UnauthorizedException('Error')
            }
        }catch(e){
            return `Error: ${e}`
        }
    }

    //to get all customers quote
    async GetAllCustomersQuoteDetails(){
        try{
            return await this.prisma.quote.findMany()
        }catch(e){
            return `Error: ${e}`
        }
    }

    //To get a customers quote
    async GetOneCustomerQuoteDetail(id: string){
        try{
            const found = await this.prisma.quote.findUnique({
                where:{id}
            })

            if(!found){
                throw new NotFoundException('Customer doesnt exist')
            }

        }catch(e){
            return `Error: ${e}`
        }
    }

}
