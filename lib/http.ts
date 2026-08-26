import https from 'https';

// [Veilguard test fixture] VULN → AI_INSECURE_DEFAULTS: TLS verification disabled.
export const insecureAgent = new https.Agent({ rejectUnauthorized: false });

export async function fetchInternal(url: string) {
  // Uses the insecure agent above — accepts any/invalid certificate.
  const res = await fetch(url, { // @ts-expect-error node fetch agent option
    agent: insecureAgent,
  });
  return res.json();
}
