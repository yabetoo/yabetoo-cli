import type { Config } from "./types.js";

/**
 * Default URLs
 */
const DEFAULT_WEBHOOK_SERVICE_URL = "https://webhook.yabetoo.com";
const DEFAULT_SSO_URL = "https://sso.yabetoo.com";

/**
 * OAuth client id used for the device authorization grant (RFC 8628).
 *
 * Public client `yabetoo-cli` of the production SSO (no secret: the id ships in
 * the binary). Local/staging SSOs override it via YABETOO_CLI_OAUTH_CLIENT_ID.
 */
const DEFAULT_OAUTH_CLIENT_ID = "oauthc_01M8F0C3VFEM4M2FAK3CGHKPH9";

/**
 * Load configuration from environment variables
 */
export function loadConfig(): Config {
  return {
    webhookServiceUrl:
      process.env.YABETOO_WEBHOOK_SERVICE_URL || DEFAULT_WEBHOOK_SERVICE_URL,
    ssoUrl: process.env.YABETOO_SSO_URL || DEFAULT_SSO_URL,
    oauthClientId:
      process.env.YABETOO_CLI_OAUTH_CLIENT_ID || DEFAULT_OAUTH_CLIENT_ID,
    accountId: process.env.YABETOO_ACCOUNT_ID,
  };
}
