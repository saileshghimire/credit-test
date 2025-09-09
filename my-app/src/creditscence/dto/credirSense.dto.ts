import { Field, InputType } from "@nestjs/graphql";


@InputType()
export class CreditSenceInputDto {
    @Field(()=> String)
    bankName: string;
    @Field(()=> String)
    accountNumber: string;
    @Field(()=> String)
    accountType: string;
    @Field(()=> String)
    balancesheet: string;
}

