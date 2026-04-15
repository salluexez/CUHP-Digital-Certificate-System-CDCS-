const fs = require("fs/promises");
const path = require("path");
const { getSupabaseClient } = require("../config/supabase");
const env = require("../config/env");

const generatedRoot = path.resolve(process.cwd(), "server/tmp/generated");

async function ensureLocalDir(relativePath) {
  const fullPath = path.join(generatedRoot, path.dirname(relativePath));
  await fs.mkdir(fullPath, { recursive: true });
}

async function saveLocally(relativePath, buffer, contentType) {
  await ensureLocalDir(relativePath);
  const fullPath = path.join(generatedRoot, relativePath);
  await fs.writeFile(fullPath, buffer);

  const urlBase = `http://localhost:${env.port}`;
  return {
    path: relativePath,
    url: `${urlBase}/uploads/${relativePath}`,
    contentType,
  };
}

async function uploadToSupabase(bucket, relativePath, buffer, contentType) {
  const client = getSupabaseClient();

  if (!client) {
    return saveLocally(relativePath, buffer, contentType);
  }

  const { error } = await client.storage
    .from(bucket)
    .upload(relativePath, buffer, {
      contentType,
      upsert: true,
    });

  if (error) {
    return saveLocally(relativePath, buffer, contentType);
  }

  const { data } = client.storage.from(bucket).getPublicUrl(relativePath);

  return {
    path: relativePath,
    url: data.publicUrl,
    contentType,
  };
}

module.exports = { uploadToSupabase, generatedRoot };
