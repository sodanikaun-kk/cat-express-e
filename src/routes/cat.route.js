import express from "express";
import { createCat, findAllCats, findOneCat, updateCat, removeCat } from "../controller/cat.controller.js";

const router = express.Router();

router.post("/api",  createCat);
router.get("/api", findAllCats);
router.get("/api/:id", findOneCat);
router.put("/api/:id", updateCat);
router.delete("/api/:id", removeCat);

export default router;