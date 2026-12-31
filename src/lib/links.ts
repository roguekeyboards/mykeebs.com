// The site describes prod mykeebs on beta too, so these never vary by environment.
export const SITE_URL = 'https://mykeebs.com';
export const APP_URL = 'https://mykeebs.info';
export const MCP_URL = 'https://api.mykeebs.info/mcp';
// Prod's photo storage. The upload URLs mykeebs-api's MCP tools hand out point here, so assistants
// running in an allowlisted sandbox (such as Claude's cloud environments) must be allowed to reach it.
export const IMAGE_UPLOAD_HOST = 'uploads.mykeebs.info';
export const SIGN_IN_URL = `${APP_URL}/sign-in`;
export const PROFILE_SETTINGS_URL = `${APP_URL}/profile/edit`;
export const SUPPORT_EMAIL = 'support@mykeebs.com';
export const DISCOVER_URL = `${APP_URL}/discover`;
export const EXAMPLE_COLLECTION_URL = `${APP_URL}/u/rogue.serenity/builds`;
export const DISCORD_URL = 'https://discord.gg/3xs65baqhd';
export const ROGUE_KEYBOARDS_URL = 'https://roguekeyboards.com';
