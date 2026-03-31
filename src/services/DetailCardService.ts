import prismaClient from "../config/prisma";

type DetailCardServiceProps = {
  id: number;
};

export class DetailCardService {
  async execute({ id }: DetailCardServiceProps) {
    const card = await prismaClient.card.findUnique({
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

    return card;
  }
}
