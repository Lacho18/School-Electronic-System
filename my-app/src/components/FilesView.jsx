import axios from "axios";
import { useEffect, useState } from "react";

export default function FilesView({ subjectName }) {
  const [filesData, setFilesData] = useState([]);
  const [fileExtensions, setFileExtensions] = useState([]);

  useEffect(() => {
    async function getFIlesData() {
      try {
        const response = await axios.get("http://localhost:8000/files", {
          params: { subject: subjectName },
        });

        const extensions = response.data.map((file) => {
          const splitName = file.name.split(".");

          return splitName[splitName.length - 1];
        });

        const filesData = response.data.map((file) => {
          const newFile = file;
          const fileNames = file.name.split("_");
          fileNames.shift();
          newFile.name = fileNames.join("_");

          return newFile;
        });

        setFileExtensions(extensions);

        setFilesData(filesData);
      } catch (error) {
        console.error("File upload failed:", error);
      }
    }

    getFIlesData();
  }, [subjectName]);

  return (
    <div className="main-file-view-div">
      {filesData.map((file, index) => {
        return (
          <div className="file-line">
            <div className="file-img-div">
              <img
                src={
                  fileExtensions[index] === "pptx"
                    ? "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Microsoft_PowerPoint_2013-2019_logo.svg/610px-Microsoft_PowerPoint_2013-2019_logo.svg.png"
                    : fileExtensions[index] === "pdf"
                      ? "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/PDF_file_icon.svg/1667px-PDF_file_icon.svg.png"
                      : fileExtensions[index] === "docx"
                        ? "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Microsoft_Word_2013-2019_logo.svg/2170px-Microsoft_Word_2013-2019_logo.svg.png"
                        : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUKajWR4QvFYjH-3Te2gut72BdDa_zjHxwsQ&s"
                }
              />
            </div>
            <div>
              <a
                href={file.url}
                download={file.name}
                className="a-download-link"
              >
                {file.name}
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
