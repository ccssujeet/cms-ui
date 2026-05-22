import { getRuntimeEnv } from 'src/utils/runtimeEnv'
"use client";
import { useState, useEffect } from "react";
import {
  Stack,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  CircularProgress,
  CardHeader,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import DocumentUploadModal from "../FileBankManager/FileUploadmodal";
import { deleteApiCall, getApiCall, putApiCall } from "src/services/http/HttpClient";
import { GET_FILE_BANK_LIST, CHECK_DELETE_FILE, UPDATE_FILE_DETAILS } from "src/services/http/EndPoints";

const FILE_TYPES = [
  { label: "All", value: "all" },
  { label: "PDF", value: "application/pdf" },
  { label: "DOC", value: "application/msword" },
];

function FileBankManager({
  mode,
  multiple,
  pickedFile,
  setPickedFile,
  pickedFiles = [],
  setPickedFiles,
  selectable = false,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedFileForEdit, setSelectedFileForEdit] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const [fileType, setFileType] = useState("all");
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const size = 10;

  const handleOpen = () => setModalOpen(true);
  const handleClose = () => setModalOpen(false);

  const getFileBankList = () => {
    if (loading) return;
    setLoading(true);

    const responseHandler = {
      onResponseSuccess(response) {
        if (page === 0) {
          setFiles(response?.data?.data || []);
        } else {
          setFiles((prevFiles) => [...prevFiles, ...(response?.data?.data || [])]);
        }
        setLoading(false);
      },
      onResponseFailed() {
        setLoading(false);
        setPage((prev) => Math.max(prev - 1, 0));
      },
      onResponseError() {
        setLoading(false);
        setPage((prev) => Math.max(prev - 1, 0));
      },
    };

    getApiCall(
      GET_FILE_BANK_LIST(page, size, searchValue),
      responseHandler,
      { "Access-Control-Allow-Origin": "*" },
      { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
    );
  };


  useEffect(() => {
    getFileBankList();
  }, [page, searchValue]);

  const handleEditFile = (file) => {
    setSelectedFileForEdit(file);
    setEditModalOpen(true);
  };

 const handleFileUpdate = async () => {
  if (!selectedFileForEdit?._id) return;

  const responseHandler = {
    onResponseSuccess(response) {
      const updated = response?.data;
      setFiles((prev) => prev.map((f) => (f._id === updated._id ? updated : f)));
      setEditModalOpen(false);
    },
    onResponseFailed(error) {
      console.error("Failed to update file:", error);
    },
    onResponseError(error) {
      console.error("Error updating file:", error);
    },
  };

  putApiCall(
    UPDATE_FILE_DETAILS(selectedFileForEdit._id),
    selectedFileForEdit,
    responseHandler,
    { "Content-Type": "application/json" },
    { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
  );
};

const handleDeleteFile = async (fileId) => {
  const responseHandler = {
    onResponseSuccess() {
      setFiles((prev) => prev.filter((f) => f._id !== fileId));
    },
    onResponseFailed(error) {
      console.error("Failed to delete file:", error);
    },
    onResponseError(error) {
      console.error("Error deleting file:", error);
    },
  };

  deleteApiCall(
    CHECK_DELETE_FILE(fileId),
    responseHandler,
    {},
    { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
  );
};


  const filteredFiles = files.filter(
    (file) =>
      (fileType === "all" || file.type?.toLowerCase() === fileType) &&
      (file.title?.toLowerCase() || "unknown").includes(searchValue.toLowerCase())
  );

  return (
    <>
      <Card sx={{ p: 2, boxShadow: 3, borderRadius: 3 }}>
        <CardHeader
          title="File Upload"
          action={
            <Button variant="contained" color="success" onClick={handleOpen}>
              Add PDF/DOC
            </Button>
          }
        />
        <CardContent>
          <Stack spacing={3}>
            <Grid container spacing={2}>
              <Grid item xs={9}>
                <TextField
                  size="small"
                  fullWidth
                  label="Search Files"
                  value={searchValue}
                  onChange={(e) => {
                    setSearchValue(e.target.value);
                    setPage(0);
                  }}
                />
              </Grid>
              <Grid item xs={3}>
                <FormControl fullWidth>
                  <InputLabel sx={{ backgroundColor: "#fff", padding: "0 8px" }}>
                    File Type
                  </InputLabel>
                  <Select
                    size="small"
                    value={fileType}
                    onChange={(e) => setFileType(e.target.value)}
                  >
                    {FILE_TYPES.map((type) => (
                      <MenuItem key={type.value} value={type.value}>
                        {type.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <Grid container spacing={3}>
              {filteredFiles.length > 0 ? (
                filteredFiles.map((file) => (
                  <Grid item key={file._id} xs={12} sm={6} md={4} lg={3}>
                    <Card sx={{ boxShadow: 2, borderRadius: 2 }}>
                      <CardContent>
                        <Stack direction="row" justifyContent="space-between">
                          {selectable && (
                            <Checkbox
                              checked={
                                multiple
                                  ? pickedFiles?.findIndex((eachFile) => eachFile._id === file._id) !== -1
                                  : file?._id === pickedFile?._id
                              }
                              onChange={() => {
                                if (multiple) {
                                  const currentIndex = pickedFiles?.findIndex((eachFile) => eachFile._id === file._id);
                                  const newPicked = [...pickedFiles];

                                  if (currentIndex === -1) {
                                    newPicked.push(file);
                                  } else {
                                    newPicked.splice(currentIndex, 1);
                                  }
                                  setPickedFiles(newPicked);
                                } else {
                                  setPickedFile(file);
                                }
                              }}
                            />
                          )}
                          <Stack direction="row" spacing={1}>
                            <Button onClick={() => handleEditFile(file)} size="small" color="primary">
                              <Edit fontSize="small" />
                            </Button>
                            <Button onClick={() => handleDeleteFile(file._id)} size="small" color="error">
                              <Delete fontSize="small" />
                            </Button>
                          </Stack>
                        </Stack>
                        {file.type?.toLowerCase() === "application/pdf" ? (
                          <iframe src={file.url} width="100%" height="150" title="PDF Preview" style={{ borderRadius: "8px" }} />
                        ) : file.type?.toLowerCase() === "application/msword" ? (
                          <iframe
                            src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(file.url)}`}
                            width="100%"
                            height="150"
                            title="DOC Preview"
                            style={{ borderRadius: "8px" }}
                          />
                        ) : (
                          <Typography variant="body2" align="center">
                            No Preview Available
                          </Typography>
                        )}
                        <Typography variant="subtitle1" sx={{ mt: 2, fontWeight: "bold" }}>
                          {file.title || "Unknown Title"}
                        </Typography>
                        {file.description && (
                          <Typography variant="body2" color="textSecondary">
                            {file.description}
                          </Typography>
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              ) : (
                !loading && (
                  <Box width="100%" textAlign="center" py={2}>
                    <Typography variant="h6" color="textSecondary">
                      No files found
                    </Typography>
                  </Box>
                )
              )}
            </Grid>
          </Stack>
        </CardContent>
      </Card>

      <DocumentUploadModal open={modalOpen} onClose={handleClose} />

      {/* Edit Modal */}
      <Dialog open={editModalOpen} onClose={() => setEditModalOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Edit File</DialogTitle>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              fullWidth
              label="Title"
              value={selectedFileForEdit?.title || ""}
              onChange={(e) =>
                setSelectedFileForEdit((prev) => ({ ...prev, title: e.target.value }))
              }
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Description"
              value={selectedFileForEdit?.description || ""}
              onChange={(e) =>
                setSelectedFileForEdit((prev) => ({ ...prev, description: e.target.value }))
              }
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditModalOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleFileUpdate}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default FileBankManager;
