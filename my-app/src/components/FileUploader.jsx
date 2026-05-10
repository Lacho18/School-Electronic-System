import axios from "axios";
import { useState } from "react";

export default function FileUploader({ subjectName }) {
  async function uploadFileHandler(e) {
    try {
      const formData = new FormData();
      formData.append("subject", subjectName);
      formData.append("file", e.target.files[0]);

      const response = await axios.post(
        "http://localhost:8000/files",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log("Upload successful:", response.data);
    } catch (error) {
      console.error("File upload failed:", error);
    }
  }

  return (
    <>
      <input
        type="file"
        id="fileUpload"
        style={{ display: "none" }}
        onChange={(e) => uploadFileHandler(e)}
      />
      <label
        htmlFor="fileUpload"
        style={{
          backgroundColor: "#1a1a1a",
          color: "white",
          padding: "8px 16px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        Upload file
      </label>
    </>
  );
}
