

import { useState } from "react";
import { uploadImage } from "../services/uploadService";

function ImageUpload({ onUpload }) {
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleUpload = async () => {
        if (!image) {
            alert("Please select an image");
            return;
        }

        try {
            setLoading(true);

            const result = await uploadImage(image);

            onUpload(result);

            alert("Image uploaded successfully!");

        } catch (error) {
            console.error(error);
            alert("Image upload failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setImage(e.target.files?.[0] || null)}
            />

            <button
                onClick={handleUpload}
                disabled={loading || !image}
                className="bg-[#650F20] text-white px-6 py-2 rounded-lg"
            >
                {loading ? "Uploading..." : "Upload Image"}
            </button>
        </div>
    );
}

export default ImageUpload;
