import { useEffect, useState } from "react";
import {
  ref,
  uploadBytes,
  listAll,
  getDownloadURL
} from "firebase/storage";
import { storage } from "../../firebase";
import { useNavigate } from "react-router-dom";

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);

  const navigate = useNavigate();
  const folderRef = ref(storage, "memories");

  // ✅ Load all existing files
  const loadFiles = async () => {
    const res = await listAll(folderRef);
    const urls = await Promise.all(
      res.items.map((item) => getDownloadURL(item))
    );
    setFiles(urls);
  };

  useEffect(() => {
    loadFiles();
  }, []);

  // ✅ Upload file
  const uploadFile = async () => {
    if (!file) return;

    const fileRef = ref(storage, `memories/${file.name}`);
    await uploadBytes(fileRef, file);
    setFile(null);
    loadFiles(); // refresh list
  };

  return (
    <div style={styles.page}>

      {/* ✅ Back button */}
      <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
        ← Back to Dashboard
      </button>

      {/* ✅ Upload Section (Top) */}
      <div style={styles.uploadBox}>
        <h2>☁ Cloud Backup</h2>

        <label style={styles.filePicker}>
          <input
            type="file"
            hidden
            onChange={(e) => setFile(e.target.files[0])}
          />
          {file ? file.name : "Click to select a file"}
        </label>

        <button style={styles.uploadBtn} onClick={uploadFile}>
          Upload File
        </button>
      </div>

      {/* ✅ Uploaded Files (Bottom) */}
      <div style={styles.filesSection}>
        <h3>📁 Your Uploaded Files</h3>

        <div style={styles.filesGrid}>
          {files.map((url, i) => (
            <a
              key={i}
              href={url}
              target="_blank"
              rel="noreferrer"
              style={styles.fileCard}
            >
              📄 File {i + 1}
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#020617",
    color: "white",
    padding: "30px 6vw"
  },
  backBtn: {
    background: "transparent",
    border: "1px solid #1e293b",
    color: "white",
    padding: "10px 20px",
    borderRadius: 10,
    cursor: "pointer",
    marginBottom: 20
  },
  uploadBox: {
    background: "#0f172a",
    padding: 24,
    borderRadius: 16,
    maxWidth: 500
  },
  filePicker: {
    display: "block",
    background: "#020617",
    border: "2px dashed #1e293b",
    padding: 20,
    borderRadius: 12,
    textAlign: "center",
    cursor: "pointer",
    marginBottom: 14
  },
  uploadBtn: {
    background: "#38bdf8",
    color: "#000",
    border: "none",
    padding: "10px 20px",
    borderRadius: 12,
    fontWeight: "bold",
    cursor: "pointer"
  },
  filesSection: {
    marginTop: 40
  },
  filesGrid: {
    marginTop: 16,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: 14
  },
  fileCard: {
    background: "#0f172a",
    padding: 16,
    borderRadius: 12,
    textDecoration: "none",
    color: "white",
    textAlign: "center"
  }
};
