import { Test, TestingModule } from '@nestjs/testing';
import { NestjsSnsSqsService } from './nestjs-sns-sqs.service.js';

describe('NestjsSnsSqsService', () => {
  let service: NestjsSnsSqsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NestjsSnsSqsService],
    }).compile();

    service = module.get<NestjsSnsSqsService>(NestjsSnsSqsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
