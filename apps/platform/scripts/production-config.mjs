const CANONICAL_PROVENANCE_CONTRACT = "0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880";

const RESERVED_HOSTS = new Set([
  "example.com",
  "example.net",
  "example.org",
  "localhost",
  "127.0.0.1",
  "::1",
  "[::1]"
]);
const RESERVED_SUFFIXES = [
  ".example.com",
  ".example.net",
  ".example.org",
  ".example",
  ".test",
  ".invalid"
];

function isReservedHost(hostname) {
  const host = hostname.toLowerCase();
  return RESERVED_HOSTS.has(host) || RESERVED_SUFFIXES.some((suffix) => host.endsWith(suffix));
}

function parseHttpsOrigin(value, name, errors) {
  let parsed;
  try {
    parsed = new URL(value ?? "");
  } catch {
    errors.push(name + " must be an absolute HTTPS origin.");
    return null;
  }

  if (
    parsed.protocol !== "https:" ||
    !parsed.hostname ||
    parsed.username ||
    parsed.password ||
    parsed.pathname !== "/" ||
    parsed.search ||
    parsed.hash
  ) {
    errors.push(name + " must be an HTTPS origin without credentials, path, query, or fragment.");
    return null;
  }
  return parsed;
}

export function validateProductionEnvironment(
  env,
  { allowCiFixtures = false } = {}
) {
  const errors = [];
  const ciFixturesAllowed = allowCiFixtures && env.GITHUB_ACTIONS === "true";

  if (allowCiFixtures && !ciFixturesAllowed) {
    errors.push("CI fixture mode is allowed only inside GitHub Actions.");
  }

  if (env.NODE_ENV !== "production") {
    errors.push("NODE_ENV must be production.");
  }

  let databaseUrl;
  try {
    databaseUrl = new URL(env.DATABASE_URL ?? "");
  } catch {
    errors.push("DATABASE_URL must be an absolute PostgreSQL URL.");
  }

  if (databaseUrl) {
    if (
      !["postgres:", "postgresql:"].includes(databaseUrl.protocol) ||
      !databaseUrl.hostname ||
      !databaseUrl.username ||
      !databaseUrl.password
    ) {
      errors.push("DATABASE_URL must include a PostgreSQL host, username, and password.");
    }

    let decodedDatabasePassword;
    try {
      decodedDatabasePassword = decodeURIComponent(databaseUrl.password);
    } catch {
      errors.push("DATABASE_URL password must use valid URL encoding.");
    }
    if (
      !ciFixturesAllowed &&
      decodedDatabasePassword !== undefined &&
      (
        decodedDatabasePassword.length < 32 ||
        /(placeholder|replace-with|change-me|build-only|ci-only|example|dev_only|password)/i.test(decodedDatabasePassword)
      )
    ) {
      errors.push("DATABASE_URL password must contain at least 32 characters and must not contain a placeholder value.");
    }

    const dbHost = databaseUrl.hostname.toLowerCase();
    if (
      ["localhost", "127.0.0.1", "::1", "[::1]"].includes(dbHost) &&
      !ciFixturesAllowed
    ) {
      errors.push("DATABASE_URL must not point to loopback in a production deployment.");
    }
    if (isReservedHost(dbHost) && !ciFixturesAllowed) {
      errors.push("DATABASE_URL must not use a reserved example hostname.");
    }
  }

  const secret = env.BETTER_AUTH_SECRET ?? "";
  if (secret.length < 32 || /\s/.test(secret)) {
    errors.push("BETTER_AUTH_SECRET must contain at least 32 non-whitespace characters.");
  } else if (
    !ciFixturesAllowed &&
    /(placeholder|replace-with|change-me|build-only|ci-only|example)/i.test(secret)
  ) {
    errors.push("BETTER_AUTH_SECRET still contains a placeholder value.");
  }

  const authOrigin = parseHttpsOrigin(env.BETTER_AUTH_URL, "BETTER_AUTH_URL", errors);
  const siweOrigin = parseHttpsOrigin(env.FANOVA_SIWE_URI, "FANOVA_SIWE_URI", errors);

  if (authOrigin && !ciFixturesAllowed && isReservedHost(authOrigin.hostname)) {
    errors.push("BETTER_AUTH_URL must use the real public application hostname, not a reserved example host.");
  }

  if (authOrigin && siweOrigin && authOrigin.origin !== siweOrigin.origin) {
    errors.push("FANOVA_SIWE_URI must use the same HTTPS origin as BETTER_AUTH_URL.");
  }

  const siweDomain = (env.FANOVA_SIWE_DOMAIN ?? "").trim().toLowerCase();
  if (!siweDomain) {
    errors.push("FANOVA_SIWE_DOMAIN is required.");
  } else if (authOrigin && siweDomain !== authOrigin.hostname.toLowerCase()) {
    errors.push("FANOVA_SIWE_DOMAIN must match the BETTER_AUTH_URL hostname.");
  }

  const provenanceContract = env.FANOVA_PROVENANCE_CONTRACT ?? "";
  if (!/^0x[a-fA-F0-9]{40}$/.test(provenanceContract)) {
    errors.push("FANOVA_PROVENANCE_CONTRACT must be a 20-byte EVM address.");
  } else if (provenanceContract.toLowerCase() !== CANONICAL_PROVENANCE_CONTRACT.toLowerCase()) {
    errors.push("FANOVA_PROVENANCE_CONTRACT must match the deployed FANOVA Soneium contract address.");
  }

  if (env.FANOVA_EMAIL_PROVIDER?.trim().toLowerCase() !== "resend") {
    errors.push("FANOVA_EMAIL_PROVIDER must be resend in production.");
  }

  const resendKey = (env.RESEND_API_KEY ?? "").trim();
  if (!/^re_[A-Za-z0-9_]{16,}$/.test(resendKey)) {
    errors.push("RESEND_API_KEY must be a valid-looking Resend key.");
  } else if (!ciFixturesAllowed && /(placeholder|replace|ci_only|example)/i.test(resendKey)) {
    errors.push("RESEND_API_KEY still contains a placeholder value.");
  }

  const sender = (env.FANOVA_EMAIL_FROM ?? "").trim();
  const senderMatch = /^([^<>\r\n]+?)\s*<([^<>\s@]+@[^<>\s@]+)>$/.exec(sender);
  if (!senderMatch) {
    errors.push("FANOVA_EMAIL_FROM must use the format Name <address@verified-domain>.");
  } else {
    const senderDomain = senderMatch[2].split("@").at(-1).toLowerCase();
    if (!senderDomain.includes(".")) {
      errors.push("FANOVA_EMAIL_FROM must use a fully qualified sender domain.");
    } else if (!ciFixturesAllowed && isReservedHost(senderDomain)) {
      errors.push("FANOVA_EMAIL_FROM must use the real verified sender domain, not a reserved example host.");
    }
  }

  const port = env.PORT?.trim() || "3000";
  if (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
    errors.push("PORT must be an integer between 1 and 65535.");
  }

  return errors;
}
