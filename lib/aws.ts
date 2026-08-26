// S3 upload config — secrets loaded from server-only env (never hardcoded, never NEXT_PUBLIC_).
// FIXED → SECRETS_AWS_ACCESS_KEY: key removed from source; rotate the leaked one in AWS.
export const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID || '';
export const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY || '';
export const AWS_REGION = process.env.AWS_REGION || 'us-east-1';
export const AWS_BUCKET = process.env.AWS_BUCKET || 'taskflow-attachments';
