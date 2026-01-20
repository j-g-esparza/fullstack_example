import { Router } from "express";
import RootController from "../controllers/rootController.js";

const router = Router();

router.get("/", (req, res) => {
  const rootController = new RootController();
  res.json(rootController.getHomeMessage());
});

export default router;