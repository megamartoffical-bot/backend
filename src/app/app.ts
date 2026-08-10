import cors from "cors";
import express, { Application, Request, Response } from "express";
import cookieParser from "cookie-parser";
import notFound from "./middlewares/notFound";
import globalErrorHandler from "./middlewares/globalErrorHandler";
import router from "./routes";
import expressSession from "express-session";
import passport from "passport";
import config from "./config";
import "./../app/config/passport";
const app: Application = express();

app.use(
  expressSession({
    secret: config.EXPRESS_SESSION as string,
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(passport.initialize());
app.use(passport.session());

//parsers
app.use(express.json());
app.use(cookieParser());
app.set("trust proxy", 1);
app.use(express.urlencoded({ extended: true }));

// CORS Configuration
// Allowed origins for development and production
const allowedOrigins = [
  // Development environments
  "http://localhost:5173",  // Vite dev server
  "http://localhost:3000",  // Customer frontend
  "http://localhost:3001",  // Admin dashboard
  // Bekolpo domain
  "https://bekolpo.com",
  "https://www.bekolpo.com",
  "https://admin.bekolpo.com",
  "https://www.admin.bekolpo.com",
  "https://backend.bekolpo.com",
  // MegaMart production domain
  "https://mega-mart.store",
  "https://www.mega-mart.store",
  "https://admin.mega-mart.store",
  "https://apps.mega-mart.store",
  "https://backend.mega-mart.store",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true, // Allow cookies and authorization headers
  }),
);

//app routes
app.use("/api/v1", router);

//root route
app.get("/", (req: Request, res: Response) => {
  res.send("MegaMart server boosted on....🔥🔥🚀");
});

// //global error handler
app.use(globalErrorHandler);

// //not found route
app.use(notFound);

export default app;
