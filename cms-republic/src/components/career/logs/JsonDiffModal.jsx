import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Grid,
  IconButton,
  Divider
} from "@mui/material";
import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import JsonViewer from "src/components/common/jsonViewer";

const JsonDiffModal = ({ open, onClose, logData }) => {
  const [previousData, setPreviousData] = useState(null);
  const [newData, setNewData] = useState(null);
  const [differences, setDifferences] = useState([]);

  useEffect(() => {
    if (logData && open) {
      try {
        const data = typeof logData === "string" ? JSON.parse(logData) : logData;

        if (data.previousData && data.newData) {
          setPreviousData(data.previousData);
          setNewData(data.newData);
          setDifferences(findDifferences(data.previousData, data.newData));
        } else if (data.newData) {
          setPreviousData({});
          setNewData(data.newData);
          setDifferences([]);
        }
      } catch (error) {
        console.error(error);
        setPreviousData(null);
        setNewData(null);
        setDifferences([]);
      }
    }
  }, [logData, open]);

  /* ------------------ DIFF LOGIC (UNCHANGED) ------------------ */
  const findDifferences = (prev, curr) => {
    const diffs = [];

    if (prev && curr) {
      Object.keys(curr).forEach((key) => {
        // ❌ hide is_deleted & is_active from UI
        if (key === "is_deleted" || key === "is_active") return;

        if (!prev.hasOwnProperty(key)) {
          diffs.push({ type: "added", key, oldValue: undefined, newValue: curr[key] });
        } else if (JSON.stringify(prev[key]) !== JSON.stringify(curr[key])) {
          diffs.push({ type: "changed", key, oldValue: prev[key], newValue: curr[key] });
        } 
      });

      Object.keys(prev).forEach((key) => {
        if (key === "is_deleted" || key === "is_active") return;

        if (!curr.hasOwnProperty(key)) {
          diffs.push({ type: "removed", key, oldValue: prev[key], newValue: undefined });
        }
      });
    }

    return diffs;
  };

  /* ------------------ DATE FORMATTER ------------------ */
  const formatTimestamp = (value) => {
    if (typeof value === "string" && value.includes("T")) {
      const d = new Date(value);
      if (!isNaN(d)) {
        return d.toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        });
      }
    }
    
    return value;
  };

  const formatValue = (value) => {
    if (typeof value === "object" && value !== null) {
      return (
        <JsonViewer 
          data={value} 
          title=""
          defaultExpanded={false}
          showCopyButton={true}
          level={1}
          maxHeight={250}
        />
      );
    }

    return formatTimestamp(value);
  };

  /* ------------------ USER AGENT DECODER ------------------ */
  const decodeUserAgent = (ua = "") => {
    let browser = "Unknown Browser";
    let os = "Unknown OS";
    let device = "Desktop";

    if (ua.includes("Chrome")) {
      const match = ua.match(/Chrome\/([\d.]+)/);
      browser = `Chrome ${match?.[1] || ""}`;
    } else if (ua.includes("Safari")) {
      browser = "Safari";
    } else if (ua.includes("Firefox")) {
      browser = "Firefox";
    }

    if (ua.includes("Mac OS X")) {
      const match = ua.match(/Mac OS X ([\d_]+)/);
      os = `macOS ${match?.[1]?.replaceAll("_", ".") || ""}`;
    } else if (ua.includes("Windows")) {
      os = "Windows";
    } else if (ua.includes("Linux")) {
      os = "Linux";
    }

    if (ua.includes("Mobile")) {
      device = "Mobile";
    }

    return { browser, os, device };
  };

  const uaInfo = decodeUserAgent(logData?.userAgent);

  /* ------------------ HELPERS ------------------ */
  const getDifferenceColor = (type) =>
    type === "added" ? "#4CAF50" : type === "removed" ? "#F44336" : "#FF9800";

  const getDifferenceIcon = (type) =>
    type === "added"
      ? "mdi:plus-circle"
      : type === "removed"
      ? "mdi:minus-circle"
      : "mdi:sync";

  const getFriendlyFieldName = (key) => {
    const map = {
      updatedAt: "Updated At",
      createdAt: "Created At",
      expiry_date: "Expiry Date",
      role_responsibility: "Role & Responsibility",
      skills: "Skills",
      department: "Department"
    };

    return map[key] || key;
  };

  const isDeleteOperation =
    logData?.action?.toLowerCase() === "delete" ||
    logData?.description?.toLowerCase()?.includes("delete");

  const isCreateOperation =
    logData?.action?.toLowerCase() === "create" ||
    logData?.action?.toLowerCase() === "add";

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
        Log Details
        <IconButton size="small" onClick={onClose}>
          <Icon icon="mdi:close" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        {/* USER AGENT (DECODED) */}
        {logData?.userAgent && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="caption" color="text.secondary">
              User Environment
            </Typography>
            <Typography variant="body2">
              <strong>Browser:</strong> {uaInfo.browser}
            </Typography>
            <Typography variant="body2">
              <strong>OS:</strong> {uaInfo.os}
            </Typography>
            <Typography variant="body2">
              <strong>Device:</strong> {uaInfo.device}
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>
        )}

        {/* CREATE */}
        {isCreateOperation && (
          <Box sx={{ p: 2, borderRadius: 2, bgcolor: "#e8f5e9", border: "1px solid #ddd" }}>
            <Typography variant="h6" color="#4CAF50">✅ Create Operation</Typography>
            <Typography>
              {logData?.moduleType} created by {logData?.userName}
            </Typography>
            {newData?.createdAt && (
              <Typography mt={1}>
                <strong>Created On:</strong> {formatTimestamp(newData.createdAt)}
              </Typography>
            )}
          </Box>
        )}

        {/* DELETE */}
        {isDeleteOperation && (
          <Box sx={{ p: 2, borderRadius: 2, bgcolor: "#fff8e1", border: "1px solid #ddd" }}>
            <Typography variant="h6" color="#FF9800">🗑 Delete Operation</Typography>
            <Typography>
              {logData?.moduleType} deleted by {logData?.userName}
            </Typography>
          </Box>
        )}

        {/* UPDATE */}
        {!isDeleteOperation && !isCreateOperation && differences.length > 0 && (
          <Box sx={{ p: 2, borderRadius: 2, bgcolor: "#fff8e1", border: "1px solid #ddd" }}>
            <Typography variant="h6" color="#FF9800">🔍 Update Details</Typography>

            <Box sx={{ mb: 2 }}>
              {previousData?.createdAt && (
                <Typography>
                  <strong>Created On:</strong> {formatTimestamp(previousData.createdAt)}
                </Typography>
              )}
              {newData?.updatedAt && (
                <Typography>
                  <strong>Updated On:</strong> {formatTimestamp(newData.updatedAt)}
                </Typography>
              )}
            </Box>

            {differences.map((diff, index) => (
              <Box
                key={index}
                sx={{
                  mb: 2,
                  p: 2,
                  borderLeft: `4px solid ${getDifferenceColor(diff.type)}`,
                  bgcolor: `${getDifferenceColor(diff.type)}10`
                }}
              >
                <Box display="flex" alignItems="center" mb={1}>
                  <Icon icon={getDifferenceIcon(diff.type)} style={{ marginRight: 8 }} />
                  <Typography fontWeight="bold">
                    {getFriendlyFieldName(diff.key)}
                  </Typography>
                  <Chip
                    label={diff.type.toUpperCase()}
                    size="small"
                    sx={{ ml: 1, bgcolor: getDifferenceColor(diff.type), color: "#fff" }}
                  />
                </Box>

                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <Typography variant="caption">Previous</Typography>
                    <Typography sx={{ fontFamily: "monospace" }}>
                      {diff.oldValue !== undefined ? formatValue(diff.oldValue) : "N/A"}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption">New</Typography>
                    <Typography sx={{ fontFamily: "monospace" }}>
                      {diff.newValue !== undefined ? formatValue(diff.newValue) : "N/A"}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            ))}
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button variant="contained" onClick={onClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default JsonDiffModal;