// FIXED → AI_INSECURE_DEFAULTS: TLS certificate validation is left ON (Node's secure
// default). If a host has an untrusted cert, fix its trust chain — don't turn checks off.
export async function fetchInternal(url: string) {
  const res = await fetch(url);
  return res.json();
}
