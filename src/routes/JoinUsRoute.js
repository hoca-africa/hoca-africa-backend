import express from "express";
import { validateJoinUs } from "../middlewares/JoinUsValidate.js";
import { SubmitJoinUs } from "../controllers/JoinUsController.js";

const JoinUsroute = express.Router();

JoinUsroute.post("/join-us", validateJoinUs, SubmitJoinUs);

export default JoinUsroute;
