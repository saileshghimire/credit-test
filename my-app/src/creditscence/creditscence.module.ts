import { Module } from '@nestjs/common';
import { CreditscenceResolver } from './creditscence.resolver';
import { CreditscenceService } from './creditscence.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  // imports:[
  //   ConfigModule
  // ],
  providers: [CreditscenceResolver, CreditscenceService]
})
export class CreditscenceModule {}
