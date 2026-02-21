
import dotenv from "dotenv";
dotenv.config(); // ✅ MUST be first

// ✅ ENV Debug Logs
console.log("📦 ENV PORT →", process.env.PORT);
console.log(
  "🔑 ENV GEMINI KEY →",
  process.env.GEMINI_API_KEY ? "Loaded" : "NOT FOUND"
);
console.log(
  "🔐 GOOGLE CLIENT ID →",
  process.env.GOOGLE_CLIENT_ID ? "Loaded" : "NOT FOUND"
);

import express from "express";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

import connectDB from "./config/db.js";
import generateRoutes from "./routes/generate.js";
import historyRoutes from "./routes/history.js";
import homeRoutes from "./routes/home.js";

const app = express();


// ✅ Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, // ⭐ REQUIRED FOR PASSPORT SESSIONS
  })
);

app.use(express.json());

app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());


// ✅ Database
connectDB();


// =========================================================
// ✅ PASSPORT GOOGLE STRATEGY (⭐ MISSING BEFORE)
// =========================================================

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:5000/auth/google/callback",
    },
    (accessToken, refreshToken, profile, done) => {
      return done(null, profile);
    }
  )
);

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));


// =========================================================
// ✅ AUTH ROUTES
// =========================================================

// GOOGLE LOGIN
app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// GOOGLE CALLBACK
app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("http://localhost:5173"); // frontend
  }
);

// GET LOGGED USER
app.get("/api/user", (req, res) => {
  if (!req.user) {
    return res.json({ loggedIn: false });
  }

  res.json({
    loggedIn: true,
    user: {
      name: req.user.displayName,
      email: req.user.emails[0].value,
      photo: req.user.photos[0].value,
    },
  });
});

// LOGOUT
app.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("http://localhost:5173");
  });
});


// =========================================================
// ✅ APP ROUTES
// =========================================================

app.use("/api/generate", generateRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/home", homeRoutes);


// ✅ Health Check
app.get("/", (req, res) => {
  res.send("✅ API running...");
});


// ✅ Port Setup
const PORT = process.env.PORT || 5000;
console.log("🚀 Backend will run on port →", PORT);

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
