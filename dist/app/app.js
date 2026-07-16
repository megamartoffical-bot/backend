"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const notFound_1 = __importDefault(require("./middlewares/notFound"));
const globalErrorHandler_1 = __importDefault(require("./middlewares/globalErrorHandler"));
const routes_1 = __importDefault(require("./routes"));
const express_session_1 = __importDefault(require("express-session"));
const passport_1 = __importDefault(require("passport"));
const config_1 = __importDefault(require("./config"));
require("./../app/config/passport");
const app = (0, express_1.default)();
app.use((0, express_session_1.default)({
    secret: config_1.default.EXPRESS_SESSION,
    resave: false,
    saveUninitialized: false,
}));
app.use(passport_1.default.initialize());
app.use(passport_1.default.session());
//parsers
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.set("trust proxy", 1);
app.use(express_1.default.urlencoded({ extended: true }));
// CORS Configuration
// Allowed origins for development and production
const allowedOrigins = [
    // Development environments
    "http://localhost:5173", // Vite dev server
    "http://localhost:3000", // Customer frontend
    "http://localhost:3001", // Admin dashboard
    // Legacy domain
    "https://cartx.com.bd",
    "https://www.cartx.com.bd",
    "https://admin.cartx.com.bd",
    "https://www.admin.cartx.com.bd",
    // MegaMart production domain
    "https://mega-mart.store",
    "https://www.mega-mart.store",
    "https://admin.mega-mart.store",
    "https://apps.mega-mart.store",
];
app.use((0, cors_1.default)({
    origin: allowedOrigins,
    credentials: true, // Allow cookies and authorization headers
}));
//app routes
app.use("/api/v1", routes_1.default);
//root route
app.get("/", (req, res) => {
    res.send("MegaMart server boosted on....🔥🔥🚀");
});
// //global error handler
app.use(globalErrorHandler_1.default);
// //not found route
app.use(notFound_1.default);
exports.default = app;
