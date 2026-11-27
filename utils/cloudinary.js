const { cloudinary } = require("../cloudConfig");

module.exports = async (publicId) => {
    return cloudinary.uploader.destroy(publicId);
};