import { Request, Response } from "express";
import { CardIdParamSchemaData } from "../schemas/cardIdParamSchema";
import { DeleteCardService } from "../services/DeleteCardService";

export class DeleteCardController {
  async handle(req: Request, res: Response) {
    const { id } = req.params as unknown as CardIdParamSchemaData;
    const deleteCardService = new DeleteCardService();
    const deletedCard = await deleteCardService.execute({ id });

    if (!deletedCard) {
      return res.status(404).json({ message: "Carta nao encontrada." });
    }

    return res.status(200).json({
      message: "Carta removida com sucesso.",
      card: deletedCard,
    });
  }
}
