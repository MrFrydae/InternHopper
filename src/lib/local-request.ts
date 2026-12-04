const LOCAL_HOSTS = new Set(["127.0.0.1:1455", "localhost:1455"]);

export function localHost(req: Request): string | null {
  const host = req.headers.get("host")?.toLowerCase();
  return host && LOCAL_HOSTS.has(host) ? host : null;
}
