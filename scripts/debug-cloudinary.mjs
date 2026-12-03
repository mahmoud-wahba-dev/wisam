import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log("Listing first 10 resources in your account...\n");
const res = await cloudinary.api.resources({ type: "upload", max_results: 10 });
if (res.resources.length === 0) {
  console.log("No resources found — the account appears to be empty.");
} else {
  for (const r of res.resources) {
    console.log("public_id:", r.public_id);
    console.log("asset_folder:", r.asset_folder ?? "(none)");
    console.log("---");
  }
}
