import { Module, forwardRef } from '@nestjs/common';
import { TicketsController } from './tickets.controller';
import { TicketsService } from './tickets.service';
import { PrismaModule } from '../../prisma/prisma.module';
import { LineModule } from '../line/line.module';
import { EventsModule } from '../../gateways/events.module';

@Module({
  imports: [PrismaModule, forwardRef(() => LineModule), forwardRef(() => EventsModule)],
  controllers: [TicketsController],
  providers: [TicketsService],
  exports: [TicketsService],
})
export class TicketsModule {}
