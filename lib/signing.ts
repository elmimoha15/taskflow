// Request signing key. FIXED → SECRETS_PRIVATE_KEY: the private key is loaded from a
// server-only env var, not committed to source. Rotate the leaked key at the provider.
export const SIGNING_PRIVATE_KEY = process.env.SIGNING_PRIVATE_KEY || '';
