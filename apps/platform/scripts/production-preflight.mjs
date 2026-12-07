import { validateProductionEnvironment } from "./production-config.mjs";

const allowCiFixtures = process.argv.includes("--allow-ci-fixtures");
const errors = validateProductionEnvironment(process.env, { allowCiFixtures });

if (errors.length > 0) {
  console.error("FANOVA production configuration preflight failed:");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}

if (allowCiFixtures) {
  console.log("FANOVA configuration preflight passed in GitHub Actions fixture mode; this is not production configuration.");
} else {
  console.log("FANOVA production configuration preflight passed.");
  console.log("This validates configuration syntax only; it does not verify DNS, Resend credentials, sender-domain status, email delivery, database connectivity, backups, or legal compliance.");
}
