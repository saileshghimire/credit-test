import { Field, InputType, ObjectType } from "@nestjs/graphql"


enum ReportContentType {
    HTML = "html",
    JSON = "json",
    PDF = "pdf"
}

export enum ReportCode {
    DATA_ONLY = "data_only",
    SACC = "sacc",
    SACC_FULL = "sacc_full",
    SACC_NEW = "sacc_new",
    EIL = "eil",
    SACC_NEW_FULL = "sacc_new_full",
    EIL_FULL = "eil_full",
    SME = "sme",
    CATEGORISED = "categorised",
    ACCOUNT_VERIFICATION_WITHOUT_BALANCE = "account_verification_without_balance",
    ACCOUNT_VERIFICATION_WITH_BALANCE = "account_verification_with_balance",
    INCOME_VERIFICATION = "income_verification",
    TENANCY_AFFORDABILITY = "tenancy_affordability",
    SIMPLE_AFFORDABILITY = "simple_affordability",
    DETAILED_AFFORDABILITY_LIXI2 = "detailed_affordability_lixi2",
    DETAILED_AFFORDABILITY_CCCFA = "detailed_affordability_cccfa",
    COMMERCIAL = "commercial",
    DATA_ONLY_UNCATEGORISED = "data_only_uncategorised",
    DATA_ONLY_CATEGORISED = "data_only_categorised",
    EQUIFAX_ACCOUNT_VERIFICATION_WITHOUT_BALANCE = "equifax_account_verification_without_balance",
    EQUIFAX_ACCOUNT_VERIFICATION_WITH_BALANCE = "equifax_account_verification_with_balance",
    EQUIFAX_INCOME_VERIFICATION = "equifax_income_verification",
    EQUIFAX_TENANCY_AFFORDABILITY = "equifax_tenancy_affordability",
    EQUIFAX_SIMPLE_AFFORDABILITY = "equifax_simple_affordability",
    EQUIFAX_DETAILED_AFFORDABILITY_LIXI2 = "equifax_detailed_affordability_lixi2",
    EQUIFAX_DETAILED_AFFORDABILITY_CCCFA = "equifax_detailed_affordability_cccfa",
    EQUIFAX_COMMERCIAL = "equifax_commercial",
    EQUIFAX_DATA_ONLY_UNCATEGORISED = "equifax_data_only_uncategorised",
    EQUIFAX_DATA_ONLY_CATEGORISED = "equifax_data_only_categorised",
    CREDITORWATCH_ACCOUNT_VERIFICATION_WITHOUT_BALANCE = "creditorwatch_account_verification_without_balance",
    CREDITORWATCH_ACCOUNT_VERIFICATION_WITH_BALANCE = "creditorwatch_account_verification_with_balance",
    CREDITORWATCH_INCOME_VERIFICATION = "creditorwatch_income_verification",
    CREDITORWATCH_TENANCY_AFFORDABILITY = "creditorwatch_tenancy_affordability",
    CREDITORWATCH_SIMPLE_AFFORDABILITY = "creditorwatch_simple_affordability",
    CREDITORWATCH_DETAILED_AFFORDABILITY_LIXI2 = "creditorwatch_detailed_affordability_lixi2",
    CREDITORWATCH_DETAILED_AFFORDABILITY_CCCFA = "creditorwatch_detailed_affordability_cccfa",
    CREDITORWATCH_COMMERCIAL = "creditorwatch_commercial",
    CREDITORWATCH_DATA_ONLY_UNCATEGORISED = "creditorwatch_data_only_uncategorised",
    CREDITORWATCH_DATA_ONLY_CATEGORISED = "creditorwatch_data_only_categorised"
}


@InputType()
export class AttachmentDto {
    @Field(() => String)
    type: string;

    @Field(() => String)
    reportCode: ReportCode;

    @Field(() => String)
    name: string;

    @Field(() => String)
    contentType: ReportContentType;

    @Field(() => String)
    content: string;
}


@InputType()
export class WebhookDto {
    @Field(() => String)
    postVersion: string;

    @Field(() => String)
    appId: string;

    @Field(() => String, { nullable: true })
    engagementUid?: string;

    @Field(() => String)
    appReference: string;

    @Field(() => String)
    createDate: string;

    @Field(() => String)
    clientName: string;

    @Field(() => String)
    storeName: string;

    @Field(() => [AttachmentDto])
    attachments: AttachmentDto[];
}

