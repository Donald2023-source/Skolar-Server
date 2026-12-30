import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./module/authentication/auth.route";
import studentRouter from "./module/student/student.route";
import teacherRouter from "./module/teacher/teacher.route";
import classRouter from "./module/class/class.router";
const app = express();

app.use(cors());
app.use(express.json());

app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/teachers", teacherRouter);
app.use("/api/student", studentRouter);
app.use("/api/classes", classRouter);

export default app;
