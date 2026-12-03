const url = process.env.SUPABASE_URL.replace(/\/+$/,""), key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const h = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
const [{ value }] = await (await fetch(`${url}/rest/v1/site_settings?key=eq.vitrine_photos&select=value`, { headers: h })).json();
if (process.argv[2] === "set") value.pages["mariage:intro"] = { ...value.pages["signature:intro"] }; else delete value.pages["mariage:intro"];
const r = await fetch(`${url}/rest/v1/site_settings`, { method: "POST", headers: { ...h, Prefer: "resolution=merge-duplicates" }, body: JSON.stringify({ key: "vitrine_photos", value, updated_at: new Date().toISOString() }) });
console.log(process.argv[2], r.status);
