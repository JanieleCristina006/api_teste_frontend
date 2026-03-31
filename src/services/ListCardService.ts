import prismaClient from "../config/prisma";

export class ListCardService {
  async execute() {
    const cards = await prismaClient.card.findMany({
      select: {
        id: true,
        nome: true,
        descricao: true,
        ataque: true,
        defesa: true,
        tipo: true,
        classe: true,
      },
      orderBy: {
        id: "asc",
      },
    });

    return cards;
  }
}
