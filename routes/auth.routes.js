import express from "express";
import chatController from "../controller/chatController.js";

const router = express.Router();

router.post("/register",chatController.registerUser);
router.post("/login",chatController.loginUser);



export default router;