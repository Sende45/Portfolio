// middleware/upload.js
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Génère une signature pour un upload direct depuis le front
exports.getUploadSignature = (req, res) => {
  try {
    // Vérifie que les variables obligatoires existent (affiche seulement les noms manquants)
    const required = ['CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET'];
    const missing = required.filter((name) => !process.env[name]);
    if (missing.length > 0) {
      return res.status(500).json({
        message: `Variables manquantes sur le serveur : ${missing.join(', ')}`,
      });
    }

    const timestamp = Math.round(Date.now() / 1000);
    const folder = 'portfolio';
    const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;

    // Le preset est optionnel : il n'est signé que s'il existe
    const paramsToSign = { timestamp, folder };
    if (uploadPreset) paramsToSign.upload_preset = uploadPreset;

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      process.env.CLOUDINARY_API_SECRET
    );

    res.json({
      timestamp,
      signature,
      folder,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      uploadPreset: uploadPreset || null,
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur signature Cloudinary' });
  }
};

// Supprime une image via son public_id
exports.deleteCloudinaryImage = async (publicId) => {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error('Erreur suppression Cloudinary:', err.message);
  }
};