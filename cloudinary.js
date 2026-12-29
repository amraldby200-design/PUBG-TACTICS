
"use strict";

window.PUBG_CLOUDINARY = {
  signatureFunction: "cloudinary-signature",

  async upload(file) {
    if (!(file instanceof File)) {
      throw new Error("الملف غير صالح.");
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "video/mp4"
    ];

    if (!allowedTypes.includes(file.type)) {
      throw new Error("نوع الملف غير مدعوم.");
    }

    const maxSize = 50 * 1024 * 1024;

    if (file.size > maxSize) {
      throw new Error("حجم الملف أكبر من 50 MB.");
    }

    const supabase = window.PUBG_SUPABASE?.getClient();

    if (!supabase) {
      throw new Error("Supabase غير متصل.");
    }

    const {
      data: sessionData,
      error: sessionError
    } = await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    if (!sessionData.session) {
      throw new Error("يجب تسجيل الدخول أولاً.");
    }

    const {
      data: signature,
      error: signatureError
    } = await supabase.functions.invoke(
      this.signatureFunction
    );

    if (signatureError) throw signatureError;

    if (
      !signature ||
      !signature.cloud_name ||
      !signature.api_key ||
      !signature.timestamp ||
      !signature.signature ||
      !signature.folder ||
      !signature.upload_preset
    ) {
      throw new Error("تعذر الحصول على بيانات رفع الملف.");
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("api_key", signature.api_key);
    formData.append("timestamp", String(signature.timestamp));
    formData.append("signature", signature.signature);
    formData.append("folder", signature.folder);
    formData.append("upload_preset", signature.upload_preset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(signature.cloud_name)}/auto/upload`,
      {
        method: "POST",
        body: formData
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error?.message || "فشل رفع الملف."
      );
    }

    return {
      url: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      resourceType: result.resource_type,
      bytes: result.bytes
    };
  }
};
