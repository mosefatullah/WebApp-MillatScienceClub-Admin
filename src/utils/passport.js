const passport = require("passport");
const { Strategy: GoogleStrategy } = require("passport-google-oauth20");
const {postgresql} = require("./config");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await postgresql.query(
          "SELECT * FROM users WHERE google_id = $1",
          [profile.id]
        );

        if (user.rows.length === 0) {
          user = await postgresql.query(
            `INSERT INTO users (name, email, google_id, role) VALUES ($1, $2, $3, 'user') RETURNING *`,
            [profile.displayName, profile.emails[0].value, profile.id]
          );
        }

        done(null, user.rows[0]);
      } catch (err) {
        done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  const user = await postgresql.query("SELECT * FROM users WHERE id = $1", [id]);
  done(null, user.rows[0]);
});

module.exports = passport;
