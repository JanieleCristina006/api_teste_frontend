import { Request, Response } from "express";
import { CardIdParamSchemaData } from "../schemas/cardIdParamSchema";
import { DetailCardService } from "../services/DetailCardService";

export class DetailCardController {
  async handle(req: Request, res: Response) {
    const { id } = req.params as unknown as CardIdParamSchemaData;
    const detailCardService = new DetailCardService();
    const card = await detailCardService.execute({ id });

    if (!card) {
      return res.status(404).json({ message: "Carta nao encontrada." });
    }

    return res.status(200).json(card);
  }
}
