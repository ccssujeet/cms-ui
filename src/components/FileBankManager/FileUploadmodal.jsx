import React, { useState, useCallback } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Grid,
  IconButton,
  Card,
  CardContent,
  CardHeader,
} from "@mui/material";
import { useDropzone } from "react-dropzone";
import Icon from "src/@core/components/icon";
import { upload } from "src/services/api/fileManager"; // Your file upload API function
import { toast } from "react-hot-toast";

const DocumentUploadModal = ({ open, onClose, getFileBankList }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [author, setAuthor] = useState("");
  const [source, setSource] = useState("");
  const [uploading, setUploading] = useState(false);

  // Validate that the file is a PDF or DOC/DOCX
  const handleFileValidation = (file) => {
    const validExtensions = /\.(pdf|doc|docx)$/i;
    if (!validExtensions.test(file.name)) {
      setFileError("Invalid file type. Please upload a PDF or DOC file.");
      setSelectedFile(null);

      return false;
    }
    setFileError("");
    setSelectedFile(file);

    return true;
  };

  // Use react-dropzone to support drag-and-drop file selection
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      setFileError("Invalid file type. Please upload a PDF or DOC file.");
      setSelectedFile(null);
    } else if (acceptedFiles.length > 0) {
      handleFileValidation(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    multiple: false,
  });

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      handleFileValidation(file);
    }
  };

  // Reset all form fields
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setAuthor("");
    setSource("");
    setSelectedFile(null);
    setFileError("");
  };

  // This function builds the FormData, calls the upload API, and handles success/error notifications
  const handleUpload = async () => {
    if (!title.trim() || !description.trim() || !author.trim() || !source.trim()) {
      toast.error("Please fill out all the fields.");

      return;
    }

    if (!selectedFile) {
      toast.error("Please select a valid file.");

      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("author", author);
    formData.append("source", source);

    try {
      setUploading(true);
      const response = await upload(formData);

      // On successful upload, notify the user and update the file list.
      toast.success("File uploaded successfully");
      resetForm();
      onClose();
      if (getFileBankList) {
        getFileBankList();
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("File upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog open={open} fullScreen onClose={onClose}>
      <DialogTitle>Upload Your Document</DialogTitle>
      <IconButton
        size="small"
        onClick={onClose}
        sx={{ position: "absolute", right: "1rem", top: "1rem" }}
      >
        <Icon icon="mdi:close" />
      </IconButton>
      <DialogContent>
        <Card>
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardHeader title="Upload File" />
                  <CardContent>
                    <Grid
                      container
                      direction="row"
                      justifyContent="center"
                      alignItems="center"
                      sx={{ width: "100%", height: "100%" }}
                    >
                      <Box
                        {...getRootProps()}
                        sx={{
                          border: "2px dashed #aaa",
                          padding: 3,
                          textAlign: "center",
                          cursor: "pointer",
                          borderRadius: 2,
                          width: "100%",
                          "&:hover": { borderColor: "primary.main" },
                        }}
                      >
                        <input {...getInputProps()} />
                        {isDragActive ? (
                          <Typography variant="body2" color="primary">
                            Drop the file here...
                          </Typography>
                        ) : (
                          <Typography variant="body2" sx={{ py: 3 }}>
                            Drag & drop a PDF or DOC file here, or click to select one.
                          </Typography>
                        )}
                      </Box>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12}>
                <input
                  accept=".pdf,.doc,.docx"
                  style={{ display: "none" }}
                  id="file-input"
                  type="file"
                  onChange={handleFileChange}
                />
                {selectedFile && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Selected file: {selectedFile.name}
                  </Typography>
                )}
                {fileError && (
                  <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                    {fileError}
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Description"
                  multiline
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  label="Source"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            resetForm();
            onClose();
          }}
          variant="text"
          color="secondary"
          disabled={uploading}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleUpload}
          disabled={uploading || !selectedFile || fileError !== ""}
        >
          {uploading ? "Uploading..." : "Upload"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DocumentUploadModal;
