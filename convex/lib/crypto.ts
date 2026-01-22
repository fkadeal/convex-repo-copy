const algorithm = { name: "AES-GCM", ivSize: 12 };

function getEncryptionKey(): string {
  const key = process.env.ENCRYPTION_KEY;
  if (!key) {
    throw new Error("ENCRYPTION_KEY environment variable is not set.");
  }
  return key;
}

async function getCryptoKey(): Promise<CryptoKey> {
  const keyString = getEncryptionKey();
  const encoder = new TextEncoder();
  const keyMaterial = encoder.encode(keyString);

  const salt = encoder.encode("convex-token-encryption-salt");
  const info = encoder.encode("token-encryption");

  return await crypto.subtle.deriveKey(
    { name: "HKDF", hash: "SHA-256", salt, info },
    await crypto.subtle.importKey("raw", keyMaterial, "HKDF", false, ["deriveKey"]),
    { name: algorithm.name, length: 256 },
    true,
    ["encrypt", "decrypt"]
  );
}

export async function encrypt(text: string): Promise<string> {
  const key = await getCryptoKey();
  const encoder = new TextEncoder();
  const data = encoder.encode(text);

  const iv = crypto.getRandomValues(new Uint8Array(algorithm.ivSize));

  const encrypted = await crypto.subtle.encrypt(
    { name: algorithm.name, iv: iv },
    key,
    data
  );

  const encryptedArray = new Uint8Array(encrypted);
  const result = new Uint8Array(iv.length + encryptedArray.length);
  result.set(iv);
  result.set(encryptedArray, iv.length);

  return btoa(String.fromCharCode(...result));
}

export async function decrypt(encryptedText: string): Promise<string> {
  const key = await getCryptoKey();
  const decoder = new TextDecoder();

  const combined = new Uint8Array(atob(encryptedText).split("").map(c => c.charCodeAt(0)));
  const iv = combined.slice(0, algorithm.ivSize);
  const ciphertext = combined.slice(algorithm.ivSize);

  const decrypted = await crypto.subtle.decrypt(
    { name: algorithm.name, iv: iv },
    key,
    ciphertext
  );

  return decoder.decode(decrypted);
}
