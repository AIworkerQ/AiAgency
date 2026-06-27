export function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be at least 32 characters");
  }
  return new TextEncoder().encode(secret);
}

export function getJwtSecretSafe(): Uint8Array | null {
  try {
    return getJwtSecret();
  } catch {
    return null;
  }
}
