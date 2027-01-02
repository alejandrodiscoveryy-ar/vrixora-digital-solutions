const PROJECT = "dfb41cea-a812-46f2-b511-7a60bd3d78af";
const ORIGIN = "https://vvxvnywzgtqhlaqpxyqh.supabase.co";
const BUCKET = `${ORIGIN}/storage/v1/object/public/project-branding/`;
// This is the same intentionally public Supabase publishable key used by
// the project's public apps. No administrative key, token or data is read.
const PUBLISHABLE_KEY = "sb_publishable_MOmcX334dezcrlRAaQlvbg_Scd-RJTV";
export type VrixoraBrand = { exterior?: string; logo?: string };
export function parseVrixoraBrand(rows: unknown): VrixoraBrand {
  if (!Array.isArray(rows)) return {};
  const result: VrixoraBrand = {};
  for (const row of rows) {
    if (!row || typeof row !== "object" || typeof row.object_path !== "string") continue;
    const asset = row.asset_key;
    const objectPath = row.object_path;
    if (asset === "exterior" && new RegExp(`^${PROJECT}/favicon-[0-9a-fA-F-]{36}\\.png$`).test(objectPath)) {
      result.exterior = BUCKET + objectPath;
    } else if (asset === "logo" && new RegExp(`^${PROJECT}/logo-[0-9a-fA-F-]{36}\\.(png|webp)$`).test(objectPath)) {
      result.logo = BUCKET + objectPath;
    }
  }
  return result;
}
export async function getVrixoraBrand(signal: AbortSignal): Promise<VrixoraBrand | null> {
  try {
    const res = await fetch(ORIGIN + "/rest/v1/rpc/get_public_app_brand_assets_v1", {
      method: "POST", signal, credentials: "omit", headers: {
        "Content-Type":"application/json", apikey:PUBLISHABLE_KEY,
      }, body: JSON.stringify({target_project_id:PROJECT, target_app_key:"vrixora"}),
    });
    if (!res.ok) return null;
    const json: unknown = await res.json();
    return Array.isArray(json) ? parseVrixoraBrand(json) : null;
  } catch (_) {
    return null;
  }
}
