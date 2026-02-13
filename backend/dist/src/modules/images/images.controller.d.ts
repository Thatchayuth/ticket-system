import { Response } from 'express';
export declare class ImagesController {
    getTicketImage(ticketId: string, filename: string, res: Response): Promise<void>;
}
