import { Module, forwardRef } from '@nestjs/common';
import { LineController } from './line.controller';
import { LineService } from './line.service';
import { LineFlexMessageService } from './line-flex-message.service';
import { LineRichMenuService } from './line-rich-menu.service';
import { TicketsModule } from '../tickets/tickets.module';
import { UsersModule } from '../users/users.module';
import { CategoriesModule } from '../categories/categories.module';
import { PrismaModule } from '../../prisma/prisma.module';
import { EventsModule } from '../../gateways/events.module';

@Module({
  imports: [PrismaModule, forwardRef(() => TicketsModule), UsersModule, CategoriesModule, EventsModule],
  controllers: [LineController],
  providers: [LineService, LineFlexMessageService, LineRichMenuService],
  exports: [LineService],
})
export class LineModule {}
