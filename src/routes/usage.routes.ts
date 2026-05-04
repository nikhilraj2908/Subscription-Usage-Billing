import { Router } from "express";
import { addUsage, getBillingSummary, getCurrentUsage } from "../controllers/usage.controller";
const router = Router();

router.post('/usage', addUsage);
router.get('/users/:id/current-usage', getCurrentUsage);
router.get('/users/:id/billing-summary', getBillingSummary);

export default router;