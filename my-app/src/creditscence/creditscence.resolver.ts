import { Mutation, Query, Resolver } from '@nestjs/graphql';
import { CreditscenceService } from './creditscence.service';
import { CreditSenceInputDto } from './dto/credirSense.dto';
import { ResposneDto } from './dto/resposne.dto';
import GraphQLJSON from 'graphql-type-json';

@Resolver()
export class CreditscenceResolver {
    constructor(
        private readonly creditscenceService: CreditscenceService
    ){}

    @Mutation(() => GraphQLJSON)
    async createCreditSence(
        createCreditSenceInput: CreditSenceInputDto
    ):Promise<any>{
        const resposne:any = await this.creditscenceService.createCreditSence(createCreditSenceInput)
        console.log('Resposne:',resposne);
        // return "Success"
        return resposne
    }

    @Mutation(() => GraphQLJSON)
    async createApplication(
        createCreditSenceInput: CreditSenceInputDto
    ):Promise<any>{
        const resposne:any = await this.creditscenceService.createApplication()
        console.log('Resposne:',resposne);
        // return "Success"
        return resposne
    }

    @Query(() => GraphQLJSON)
    async checkDocumentStatus(
        appId: string
    ){
        const resposne:any = await this.creditscenceService.getStatusOfDocumentUplaod(appId)
        console.log('Resposne:',resposne);
        // return "Success"
        return resposne
    }

    @Query(() => String)
    async hello() : Promise<string> {
        return "Hello World!"
    }

    @Query(() => GraphQLJSON)
    async getDetailsOfDocument(
        documentId: string
    ):Promise<any>{
        const resposne:any = await this.creditscenceService.getDetailsOfDocument(documentId)
        console.log('Resposne:',resposne);
        return resposne
        // return "Success"
    }
    
}
