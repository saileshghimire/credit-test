import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { privateDecrypt } from 'crypto';
import { lexicographicSortSchema } from 'graphql';
import { CreditSenceInputDto } from './dto/credirSense.dto';


@Injectable()
export class CreditscenceService {

    constructor(
        private readonly configService: ConfigService,

    ){}

    async createCreditSence(data:CreditSenceInputDto):Promise<any>{
        const app:any = await this.createApplication()
        const document = await this.uploadDocument(app.App_ID, data.balancesheet)
        return "Credit Sence Created"
    }

    /*
    1. create a DU app (Document upload(DU))
    2. Response will have appId which is unique for each application, i.e each submittion,
    3. result.data.Response.App_ID and result.data.Response.App_Ref
    4. upload document against that appId
    */
    async createApplication():Promise<any>{
        try {
            
            const result = await axios.post(`https://api.creditsense.com.au/v2.3/#${this.configService.get<string>('CREDITSENSE_API_Key')}/app/create`,
                {
                    settings:{
                        "API_TOKEN": this.configService.get<string>('CREDITSENSE_API_Token'),
                    },
                    "Payload":{
                        "App_Ref": "B123",
                        "Client_Code": "PICK01",
                        "Is_Unique_Reference": false
                    }
                },
                {
                    headers: {
                      'Content-Type': 'application/json',

                    }
                  }
            )

            // in this response appId is important i.e unique application id
            return result.data.applicationReference
        } catch (error) {
            console.log("Error", error);
        }
    }

    /*
    1. appId got from Response of createApplication 
    2. search application by appId
    3. use case - to check if application exist or not  
    */
    async searchApplication(appId:string):Promise<any>{
        try {
            const result = await axios.post(
                `https://api.creditsense.com.au/v2.3/${this.configService.get<string>('CREDITSENSE_API_Key')}/app/search`,
                {
                   "Settings": {
                    "API_TOKEN": this.configService.get<string>('CREDITSENSE_API_Token'),
                    "Raise_Error":300 // optional status when error occured
                   },
                   "Payload":{
                    "App_ID": appId,
                    "App_ref":"uuid-32char",// available at reposne of createApplication
                    "Client_Code":"PICK01",
                    "Date_Range":{
                        "From": "2020-04-19 15:24:05.000000 +10:00",
                        "To": "2020-04-26 15:24:05.000000 +10:00"
                    }
                   }
                }
            )
            console.log("result at search Application",result.data );
            return result.data
        } catch (error) {
            console.log('Error at searchAplication:',Error );
        }
        return null;
    }

    async deleteApplication(appId:string):Promise<any>{
        try {
            const result = await axios.post(
                `https://api.creditsense.com.au/v2.3/${this.configService.get<string>('CREDITSENSE_API_Key')}/app/delete`,
                {
                   "Settings": {
                    "API_TOKEN": this.configService.get<string>('CREDITSENSE_API_Token'),
                   },
                   "Payload":{
                    "App_ID": appId,
                   }
                }
            )
            console.log('Reposne at delete Application:', result.data);
            return result.data;
        } catch (error) {
            console.log('Error at deleteAplication:',Error );
        }
        return null;
        
    }

    async uploadDocument(appId:string, document:string):Promise<any>{
        try {
            const result = await axios.post(
                `https://api.creditsense.com.au/v2.3/#${this.configService.get<string>('CREDITSENSE_API_Key')}/dataSource/create`,
                {
                    "Settings":{
                        "API_TOKEN": this.configService.get<string>('CREDITSENSE_API_Token'),

                    },
                    "Payload":{
                        "App_ID": appId,
                        "Type":{
                            "Code":"document"
                        },
                        "Data_Source":{
                            "Document":{
                                "File":{
                                    "Attachment": document,
                                    "Media_Type":"application/pdf",
                                    "Label":`Bank Statement of ${appId}`,
                                }
                            }
                        }

                    }
                }
            )
            // save Document_UID cause this unique it is used to extrat details from slip.
            console.log("result of upload document at credit sense",result.data );
            return result.data
        } catch (error) {
            console.log('Error at upload Document at credit sense:',error );
        }
        return null;
    }

    async getStatusOfDocumentUplaod(appId:string):Promise<any>{
        try {
            const result = await axios.post(
                `https://api.creditsense.com.au/v2.3/${this.configService.get<string>('CREDITSENSE_API_Key')}/dataSource/getStatus`,
                {
                    "Settings": {
                     "API_TOKEN": this.configService.get<string>('CREDITSENSE_API_Token'),
                    },
                    "Payload":{
                     "App_ID": appId,
                    }
                },
                {
                    headers: {
                      'Content-Type': 'application/json',
                    }
                }
            )
            console.log("Result of getStatus", result.data);
            return result.data;
        } catch (error) {
            console.log('Error at getStatusOfDocumentUplaod:', error);
        }
        return null;
    }

    async getDetailsOfDocument(Document_UID:string):Promise<any>{
        try {
            const result = await axios.post(
                `https://api.creditsense.com.au/v2.3/${this.configService.get<string>('CREDITSENSE_API_Key')}/document/get`,
                {
                    "Settings": {
                     "API_TOKEN": this.configService.get<string>('CREDITSENSE_API_Token'),
                    },
                    "Payload":{
                     "Document_UID": Document_UID,
                    }
                },
                {
                    headers: {
                      'Content-Type': 'application/json',
                    }
                }
            )
            console.log("resulf of getDetailsOfDocument", result);
            return result.data;
        } catch (error) {
            console.log('Error at getDetailsOfDocument:', error);
        }
        return null;
    }

    async getBankList():Promise<any>{
        try {
            const localityCode = "en_AU"
            const result = await axios.post(
            `https://creditsense.com.au/ajax/bankList/${localityCode}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                }
            }
           )
           console.log('Result at getBankList:', result.data);
            return result.data; 
        } catch (error) {
            console.log('Error at getBankList:', error);
        }
        return null;
    }
}