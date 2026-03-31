import { Request, Response } from "express";
import { ListCardService } from "../services/ListCardService";

export class ListCardController {
  async handle(_req: Request, res: Response) {
    const listCardService = new ListCardService();
    const cards = await listCardService.execute();

    res.status(200).json(cards);
  }
}
