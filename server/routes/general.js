import express from "express";
import { getDashboard, search } from "../controllers/general.js";

const router = express.Router();

router.get("/dashboard", getDashboard);
router.get("/search", search);

export default router;
