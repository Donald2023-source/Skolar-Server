import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./module/authentication/auth.route";

import teacherRoutes from "./module/teacher/teacher.route";
const app = express();

app.use(cors());
app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/teachers", teacherRoutes);


export default app;
