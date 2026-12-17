
import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const uploadImage = async (file, folder = "grab26/products") => {
  const formData = new FormData();

  formData.append("image", file);
  formData.append("folder", folder);

  const response = await axios.post(
    `${API_URL}/upload/image`,
    formData,
    {
      withCredentials: true,
    }
  );

  return response.data.image;
};
