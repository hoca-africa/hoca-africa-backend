import { Router } from "express";
import joinUsRoute from "./JoinUsRoute.js";

const router = Router();
router.use("/join-us", joinUsRoute);

export default router;
