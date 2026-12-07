import assert from "node:assert/strict";
import test from "node:test";
import { validateProductionEnvironment } from "./production-config.mjs";

const validEnvironment = () => ({
  NODE_ENV: "production",
  DATABASE_URL: "postgres://fanova:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef@db:5432/fanova",
  BETTER_AUTH_SECRET: "R7nW4q2J9vK6mP3xT8aC5dF1hL0sB7uQ4zY6eG2i",
  BETTER_AUTH_URL: "https://fanova.app",
  FANOVA_SIWE_DOMAIN: "fanova.app",
  FANOVA_SIWE_URI: "https://fanova.app",
  FANOVA_PROVENANCE_CONTRACT: "0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880",
  FANOVA_EMAIL_PROVIDER: "resend",
  RESEND_API_KEY: "re_12345678901234567890123456789012",
  FANOVA_EMAIL_FROM: "FANOVA <no-reply@mail.fanova.app>",
  PORT: "3000"
});

test("accepts a syntactically valid production configuration", () => {
  assert.deepEqual(validateProductionEnvironment(validEnvironment()), []);
});

test("rejects a short or placeholder Better Auth secret", () => {
  const env = validEnvironment();
  env.BETTER_AUTH_SECRET = "replace-with-a-secret-long-enough-to-pass";
  assert.ok(validateProductionEnvironment(env).some((error) => error.includes("placeholder")));
});


test("rejects a short URL-decoded PostgreSQL password outside CI", () => {
  const env = validEnvironment();
  env.DATABASE_URL = `postgres://fanova:${encodeURIComponent("short@pass")}@db:5432/fanova`;
  assert.ok(validateProductionEnvironment(env).some((error) =>
    error.includes("DATABASE_URL password")
  ));
});


test("accepts a 32-character PostgreSQL password after URL decoding", () => {
  const env = validEnvironment();
  const password = `${"a".repeat(30)}@b`;
  env.DATABASE_URL = `postgres://fanova:${encodeURIComponent(password)}@db:5432/fanova`;
  assert.deepEqual(validateProductionEnvironment(env), []);
});

test("rejects a long placeholder PostgreSQL password outside CI", () => {
  const env = validEnvironment();
  env.DATABASE_URL = "postgres://fanova:replace-with-a-long-production-password@db:5432/fanova";
  assert.ok(validateProductionEnvironment(env).some((error) =>
    error.includes("DATABASE_URL password")
  ));
});

test("rejects a valid-format contract address that is not the deployed FANOVA contract", () => {
  const env = validEnvironment();
  env.FANOVA_PROVENANCE_CONTRACT = "0x1111111111111111111111111111111111111111";
  assert.ok(validateProductionEnvironment(env).some((error) =>
    error.includes("deployed FANOVA Soneium contract")
  ));
});

test("rejects a loopback database outside CI", () => {
  const env = validEnvironment();
  env.DATABASE_URL = "postgres://fanova:password@127.0.0.1:5432/fanova";
  assert.ok(validateProductionEnvironment(env).some((error) => error.includes("loopback")));
});

test("allows CI-only loopback and placeholder fixtures only inside GitHub Actions", () => {
  const env = validEnvironment();
  env.GITHUB_ACTIONS = "true";
  env.DATABASE_URL = "postgres://fanova:fanova_dev_only@127.0.0.1:5432/fanova";
  env.BETTER_AUTH_SECRET = "ci-only-secret-with-at-least-32-characters";
  env.RESEND_API_KEY = "re_ci_only_placeholder";
  env.FANOVA_EMAIL_FROM = "FANOVA <no-reply@example.com>";
  assert.deepEqual(validateProductionEnvironment(env, { allowCiFixtures: true }), []);
});

test("rejects the CI fixture override outside GitHub Actions", () => {
  const env = validEnvironment();
  assert.ok(
    validateProductionEnvironment(env, { allowCiFixtures: true }).some((error) =>
      error.includes("only inside GitHub Actions")
    )
  );
});

test("rejects non-HTTPS authentication origins", () => {
  const env = validEnvironment();
  env.BETTER_AUTH_URL = "http://fanova.app";
  assert.ok(validateProductionEnvironment(env).some((error) => error.includes("BETTER_AUTH_URL")));
});

test("requires SIWE origin and domain to match the authentication origin", () => {
  const env = validEnvironment();
  env.FANOVA_SIWE_DOMAIN = "other.fanova.app";
  assert.ok(validateProductionEnvironment(env).some((error) => error.includes("FANOVA_SIWE_DOMAIN")));
  env.FANOVA_SIWE_DOMAIN = "fanova.app";
  env.FANOVA_SIWE_URI = "https://other.fanova.app";
  assert.ok(validateProductionEnvironment(env).some((error) => error.includes("same HTTPS origin")));
});

test("rejects an invalid provenance contract address", () => {
  const env = validEnvironment();
  env.FANOVA_PROVENANCE_CONTRACT = "0x1234";
  assert.ok(validateProductionEnvironment(env).some((error) => error.includes("20-byte EVM address")));
});

test("rejects missing Resend configuration and invalid sender format", () => {
  const env = validEnvironment();
  env.FANOVA_EMAIL_PROVIDER = "development";
  env.RESEND_API_KEY = "";
  env.FANOVA_EMAIL_FROM = "no-reply";
  const errors = validateProductionEnvironment(env);
  assert.ok(errors.some((error) => error.includes("FANOVA_EMAIL_PROVIDER")));
  assert.ok(errors.some((error) => error.includes("RESEND_API_KEY")));
  assert.ok(errors.some((error) => error.includes("FANOVA_EMAIL_FROM")));
});

test("rejects reserved sender domains and invalid ports", () => {
  const env = validEnvironment();
  env.FANOVA_EMAIL_FROM = "FANOVA <no-reply@example.com>";
  env.PORT = "70000";
  const errors = validateProductionEnvironment(env);
  assert.ok(errors.some((error) => error.includes("reserved example host")));
  assert.ok(errors.some((error) => error.includes("PORT")));
});
