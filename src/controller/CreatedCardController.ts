import { Request,Response } from "express";
import { CreatedCardService } from "../services/CreatedCardService";
import { CreateCardSchemaData } from "../schemas/createCardSchema";


export class CreatedCardController{
    async handle(req:Request<{}, {}, CreateCardSchemaData>,res:Response){
        const {nome,ataque,classe,defesa,descricao,tipo} = req.body

        const createCategory = new CreatedCardService();

        const date = await createCategory.execute({nome,ataque,classe,defesa,descricao,tipo})

        res.status(201).json(date)
    }
}

