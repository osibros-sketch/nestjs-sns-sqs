import { Module } from '@nestjs/common';
import { NestjsSnsSqsService } from './nestjs-sns-sqs.service.js';

@Module({
  providers: [NestjsSnsSqsService],
  exports: [NestjsSnsSqsService],
})
export class NestjsSnsSqsModule {}
