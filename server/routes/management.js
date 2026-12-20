import express from "express";
import {
  getAdmins,
  getAffiliates,
  getPerformance,
} from "../controllers/management.js";

const router = express.Router();

router.get("/admins", getAdmins);
router.get("/affiliates", getAffiliates);
router.get("/performance/:id", getPerformance);

export default router;
