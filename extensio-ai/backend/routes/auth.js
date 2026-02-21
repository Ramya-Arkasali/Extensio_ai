const express = require("express");
const passport = require("passport");

const router = express.Router();

/* GOOGLE LOGIN */
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

/* GOOGLE CALLBACK */
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("http://localhost:5173");
  }
);

/* GET LOGGED USER */
router.get("/user", (req, res) => {
  if (!req.user) return res.json({ loggedIn: false });

  res.json({
    loggedIn: true,
    user: {
      name: req.user.displayName,
      email: req.user.emails[0].value,
      photo: req.user.photos[0].value,
    },
  });
});

/* LOGOUT */
router.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("http://localhost:5173");
  });
});

module.exports = router;
