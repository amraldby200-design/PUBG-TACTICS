
/* =================================
   PUBG TACTICS
   Cloudinary Upload Integration
================================= */

"use strict";

const CLOUDINARY_CONFIG = {
  signatureFunction:
    "cloudinary-signature"
};

async function uploadToCloudinary(file) {
  if (!(file instanceof File)) {
    throw new Error("Invalid file.");
  }

  const supabase = window.PUBG_SUPABASE?.getClient();

  if (!supabase) {
    throw new Error("Supabase is not initialized.");
  }

  // Get the signed-in user's session
  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (sessionError || !sessionData.session) {
    throw new Error("Please sign in first.");
  }

  // Request upload signature from Supabase Edge Function
  const { data: signature, error: signatureError } =
    await supabase.functions.invoke(
      CLOUDINARY_CONFIG.signatureFunction
    );

  if (signatureError || !signature) {
    throw new Error("Could not obtain upload signature.");
  }

  // Prepare Cloudinary upload
  const formData = new FormData();

  formData.append("file", file);
  formData.append("api_key", signature.api_key);
  formData.append("timestamp", signature.timestamp);
  formData.append("signature", signature.signature);
  formData.append("folder", signature.folder);
  formData.append("upload_preset", signature.upload_preset);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${signature.cloud_name}/auto/upload`,
    {
      method: "POST",
      body: formData
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error?.message || "Cloudinary upload failed."
    );
  }

  return {
    url: result.secure_url,
    publicId: result.public_id,
    format: result.format,
    resourceType: result.resource_type
  };
}

window.PUBG_CLOUDINARY = {
  upload: uploadToCloudinary
};
