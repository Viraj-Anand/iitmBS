// Filebase (S3-compatible) requests signed with SigV4, for chat-upload and chat-media.
//
// Secrets (supabase secrets set ...):
//   FILEBASE_KEY, FILEBASE_SECRET, FILEBASE_BUCKET
//   FILEBASE_ENDPOINT   (optional; defaults to https://s3.filebase.io)
//   FILEBASE_REGION     (optional; defaults to us-east-1)

const enc = new TextEncoder();

async function hmac(key: Uint8Array | string, data: string): Promise<Uint8Array> {
  const cryptoKey = await crypto.subtle.importKey("raw", typeof key === "string" ? enc.encode(key) : key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, enc.encode(data)));
}
function hex(bytes: Uint8Array): string {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function sha256Hex(data: string): Promise<string> {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(data))));
}

export type Storage = (method: "GET" | "HEAD" | "PUT" | "DELETE", key: string, body?: Uint8Array, contentType?: string) => Promise<Response>;

/** Returns a function that sends one signed request for one object, or null when the secrets are missing. */
export function openStorage(): Storage | null {
  const accessKey = Deno.env.get("FILEBASE_KEY");
  const secretKey = Deno.env.get("FILEBASE_SECRET");
  const bucket = Deno.env.get("FILEBASE_BUCKET");
  if (!accessKey || !secretKey || !bucket) return null;
  const endpoint = (Deno.env.get("FILEBASE_ENDPOINT") || "https://s3.filebase.io").replace(/\/$/, "");
  const region = Deno.env.get("FILEBASE_REGION") || "us-east-1";

  return async (method, key, body, contentType) => {
    const amzDate = new Date().toISOString().replace(/[:-]|\.\d{3}/g, "");
    const dateStamp = amzDate.slice(0, 8);
    const uri = `/${bucket}/${key.split("/").map(encodeURIComponent).join("/")}`;
    const payloadHash = "UNSIGNED-PAYLOAD";
    const signedHeaders = "host;x-amz-content-sha256;x-amz-date";
    const canonical = [
      method, uri, "",
      `host:${new URL(endpoint).host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`,
      signedHeaders, payloadHash,
    ].join("\n");
    const scope = `${dateStamp}/${region}/s3/aws4_request`;
    const toSign = ["AWS4-HMAC-SHA256", amzDate, scope, await sha256Hex(canonical)].join("\n");
    const signingKey = await hmac(await hmac(await hmac(await hmac(`AWS4${secretKey}`, dateStamp), region), "s3"), "aws4_request");
    const headers: Record<string, string> = {
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: `AWS4-HMAC-SHA256 Credential=${accessKey}/${scope}, SignedHeaders=${signedHeaders}, Signature=${hex(await hmac(signingKey, toSign))}`,
    };
    if (contentType) headers["Content-Type"] = contentType;
    return await fetch(`${endpoint}${uri}`, { method, headers, body });
  };
}
