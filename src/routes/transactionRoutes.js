import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createTransaction,
  getTransactions
} from "../controllers/transactionController.js";

const router = express.Router();

//  Create
router.post("/", protect, createTransaction);

//  Get
router.get("/", protect, getTransactions);

export default router;