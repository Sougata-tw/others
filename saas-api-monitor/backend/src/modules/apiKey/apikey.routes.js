import express from "express";
import { createKey,getKeys } from "./apikey.controller.js";
import authMiddleware from "../../middlewares/auth.middleware.js";

const router = express.Router();
router.get("/", authMiddleware,getKeys);

router.post("/", authMiddleware, createKey);

export default router;
