import { Pool } from "pg";

/**
 * Promote (or demote) an EXISTING user's role without touching their
 * password. seed.mjs's "on conflict do update" would overwrite a user's
 * password_hash with whatever OWNER_PASSWORD/SEED_DEMO password it was
 * given -- fine for the one bootstrap owner row it manages, wrong for
 * anyone who has already signed up and set their own password (e.g.
 * Torree's own torree.marcel@gmail.com account, created through the
 * public /login signup flow, which needs its role flipped to "owner"
 * without resetting the password he already knows).
 *
 * Usage:
 *   DATABASE_URL=... node scripts/promote-user.mjs torree.marcel@gmail.com owner
 *
 * Valid roles: owner, admin, team, client, fan (see db/schema.sql users_role_check).
 */

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Add it to .env.local or the environment.");
  process.exit(1);
}

const [, , emailArg, roleArg] = process.argv;
const VALID_ROLES = ["owner", "admin", "team", "client", "fan"];

if (!emailArg || !roleArg) {
  console.error("Usage: node scripts/promote-user.mjs <email> <role>");
  console.error(`Valid roles: ${VALID_ROLES.join(", ")}`);
  process.exit(1);
}
if (!VALID_ROLES.includes(roleArg)) {
  console.error(`Invalid role "${roleArg}". Valid roles: ${VALID_ROLES.join(", ")}`);
  process.exit(1);
}

const email = emailArg.toLowerCase().trim();
const pool = new Pool({ connectionString: url });

try {
  const { rows } = await pool.query(
    "update users set role = $2 where email = $1 returning email, name, role",
    [email, roleArg]
  );
  if (!rows.length) {
    console.error(`No user found with email "${email}". They need to sign up at /login first.`);
    process.exitCode = 1;
  } else {
    console.log(`Promoted: ${rows[0].email} (${rows[0].name}) is now "${rows[0].role}".`);
  }
} catch (error) {
  console.error("promote failed:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
