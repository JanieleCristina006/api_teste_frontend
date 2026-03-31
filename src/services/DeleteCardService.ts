import prismaClient from "../config/prisma";

type DeleteCardServiceProps = {
  id: number;
};

export class DeleteCardService {
  async execute({ id }: DeleteCardServiceProps) {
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

    const deletedCard = await prismaClient.card.delete({
      where: {
        id,
      },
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

    return deletedCard;
  }
}
