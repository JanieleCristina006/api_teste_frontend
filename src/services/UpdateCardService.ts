import prismaClient from "../config/prisma";
import { UpdateCardSchemaData } from "../schemas/updateCardSchema";

type UpdateCardServiceProps = {
  id: number;
  data: UpdateCardSchemaData;
};

export class UpdateCardService {
  async execute({ id, data }: UpdateCardServiceProps) {
    const cardExists = await prismaClient.card.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
      },
    });

    if (!cardExists) {
      return null;
    }

    const updatedCard = await prismaClient.card.update({
      where: {
        id,
      },
      data,
      select: {
        id: true,
        nome: true,
        descricao: true,
        ataque: true,
        defesa: true,
        tipo: true,
        classe: true,
      },
    });

    return updatedCard;
  }
}
