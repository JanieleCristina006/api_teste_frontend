import prismaClient from "../config/prisma";

type CreatedCardServiceProps = {
   
    nome:string,
    descricao:string,
    ataque: number,
    defesa: number,
    classe: "MAGO" | "PALADINO" | "CACADOR" | "DRUIDA" | "QUALQUER",
    tipo: "MAGIA" | "CRIATURA"
}



export class CreatedCardService{
    async execute({nome,ataque,classe,defesa,descricao,tipo}:CreatedCardServiceProps){
        const createdCard = prismaClient.card.create({
            data:{
                nome: nome,
                ataque: ataque,
                classe:classe,
                defesa:defesa,
                descricao:descricao,
                tipo:tipo
            },
            select:{
                id:true,
               nome: true,
                ataque: true,
                classe:true,
                defesa:true,
                descricao:true,
                tipo:true
                
            }
        })

        return createdCard;
    }
}