import { Router } from "express";
import { CreatedCardController } from "../controller/CreatedCardController";
import { DeleteCardController } from "../controller/DeleteCardController";
import { DetailCardController } from "../controller/DetailCardController";
import { ListCardController } from "../controller/ListCardController";
import { UpdateCardController } from "../controller/UpdateCardController";
import { validateSchema } from "../midlleware/validateSchema";
import { cardIdParamSchema } from "../schemas/cardIdParamSchema";
import { createCardSchema } from "../schemas/createCardSchema";
import { updateCardSchema } from "../schemas/updateCardSchema";

const router = Router();

router.post("/create", validateSchema(createCardSchema), new CreatedCardController().handle);
router.get("/cards", new ListCardController().handle);
router.get("/cards/:id", validateSchema(cardIdParamSchema), new DetailCardController().handle);
router.put("/cards/:id", validateSchema(updateCardSchema), new UpdateCardController().handle);
router.delete("/cards/:id", validateSchema(cardIdParamSchema), new DeleteCardController().handle);

export { router };
