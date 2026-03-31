import { Request, Response } from "express";
import {
  UpdateCardParamSchemaData,
  UpdateCardSchemaData,
} from "../schemas/updateCardSchema";
import { UpdateCardService } from "../services/UpdateCardService";

export class UpdateCardController {
  async handle(req: Request, res: Response) {
    const { id } = req.params as unknown as UpdateCardParamSchemaData;
    const data = req.body as UpdateCardSchemaData;
    const updateCardService = new UpdateCardService();
    const card = await updateCardService.execute({ id, data });

    if (!card) {
      return res.status(404).json({ message: "Carta nao encontrada." });
    }

    return res.status(200).json(card);
  }
}
