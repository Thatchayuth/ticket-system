import { Controller, Get, Param, Res, NotFoundException } from '@nestjs/common';
import { Response } from 'express';
import { Public } from '../auth/decorators/public.decorator';
import { join } from 'path';
import { existsSync, createReadStream } from 'fs';

@Controller('images')
export class ImagesController {
  @Public()
  @Get('tickets/:ticketId/:filename')
  async getTicketImage(
    @Param('ticketId') ticketId: string,
    @Param('filename') filename: string,
    @Res() res: Response,
  ) {
    const imagePath = join(process.cwd(), 'public', 'uploads', 'tickets', ticketId, filename);

    if (!existsSync(imagePath)) {
      throw new NotFoundException('Image not found');
    }

    // Determine content type
    const ext = filename.split('.').pop()?.toLowerCase();
    const contentTypes: Record<string, string> = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      gif: 'image/gif',
      webp: 'image/webp',
    };

    const contentType = contentTypes[ext || 'jpg'] || 'image/jpeg';
    
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');

    const stream = createReadStream(imagePath);
    stream.pipe(res);
  }
}
