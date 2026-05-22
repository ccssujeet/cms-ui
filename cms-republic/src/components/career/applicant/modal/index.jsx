import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Typography, Box, Grid, Card, CardContent, Avatar, Divider, Chip, IconButton } from "@mui/material";
import { 
  Person, Email, Phone, Work, LocationOn, CalendarToday, 
  AccessTime, Business, LinkedIn, GitHub, Language, 
  Close, Instagram, Twitter, Facebook 
} from "@mui/icons-material";

import { useEffect, useState } from "react";

// --- Design Constants based on your Image ---
const BRAND_COLOR = "#6366f1"; // Modern Indigo
const HEADER_COLOR = "#eef2ff"
const ACCENT_ORANGE = "#ff6b35";
const SOFT_SHADOW = "0px 10px 30px rgba(0, 0, 0, 0.05)";
const RADIUS = "24px";

export const CommentEditModal = ({ open, onClose, onSave, previousComments = [], user }) => {
    const [localComment, setLocalComment] = useState('');

    useEffect(() => {
        if (!open) {
            setLocalComment('');
        }
    }, [open]);

    const handleSave = () => {
        if (localComment.trim()) {
            onSave(localComment.trim());
            setLocalComment('');
            onClose();
        }
    };

    const handleCancel = () => {
        setLocalComment('');
        onClose();
    };

    const formatRecruiterName = (recruiterName) => {
        if (recruiterName && !recruiterName.includes('@')) return recruiterName;
        if (recruiterName && recruiterName.includes('@')) return recruiterName;
        
        return 'Unknown Recruiter';
    };

    return (
        <Dialog
            open={open}
            onClose={handleCancel}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: RADIUS,
                    maxHeight: '80vh',
                    boxShadow: SOFT_SHADOW
                },
            }}
        >
            <DialogTitle sx={{ fontWeight: 800, fontSize: '1.5rem', pt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                Add Comment
                <IconButton onClick={handleCancel} size="small"><Close /></IconButton>
            </DialogTitle>

            <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, px: 3 }}>
                <Box sx={{ mb: 1 }}>
                    <Typography variant="overline" sx={{ fontWeight: 700, color: 'text.secondary', letterSpacing: 1 }}>
                        History
                    </Typography>
                    <Box sx={{ 
                        maxHeight: '220px', 
                        overflowY: 'auto',
                        mt: 1,
                        pr: 1,
                        '&::-webkit-scrollbar': { width: '4px' },
                        '&::-webkit-scrollbar-thumb': { backgroundColor: '#eee', borderRadius: '10px' }
                    }}>
                        {previousComments.length > 0 ? (
                            [...previousComments].reverse().map((comment, index) => (
                                <Box key={index} sx={{ mb: 2, p: 2, borderRadius: '16px', bgcolor: '#f8fafc', border: '1px solid #f1f5f9' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                        <Typography variant="caption" sx={{ fontWeight: 700, color: BRAND_COLOR }}>
                                            {formatRecruiterName(comment.recruiter)}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                                            {new Date(comment.timestamp).toLocaleDateString()}
                                        </Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ color: '#475569' }}>{comment.text}</Typography>
                                </Box>
                            ))
                        ) : (
                            <Typography variant="body2" sx={{ color: 'text.disabled', py: 2, textAlign: 'center' }}>No previous comments yet.</Typography>
                        )}
                    </Box>
                </Box>

                <TextField
                    fullWidth
                    multiline
                    minRows={3}
                    placeholder="Write your thoughts here..."
                    value={localComment}
                    onChange={(e) => setLocalComment(e.target.value)}
                    sx={{ 
                        '& .MuiOutlinedInput-root': { 
                            borderRadius: '16px',
                            backgroundColor: '#fff',
                            '& fieldset': { borderColor: '#e2e8f0' }
                        } 
                    }}
                />
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 0 }}>
                <Button onClick={handleCancel} sx={{ color: 'text.secondary', textTransform: 'none', fontWeight: 600 }}>Cancel</Button>
                <Button
                    onClick={handleSave}
                    variant="contained"
                    disabled={!localComment.trim()}
                    sx={{ 
                        borderRadius: '12px', 
                        px: 4, 
                        bgcolor: BRAND_COLOR, 
                        boxShadow: '0 8px 16px rgba(99, 102, 241, 0.08)',
                        textTransform: 'none',
                        fontWeight: 600
                    }}
                >
                    Post Comment
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export const BasicInfoViewModal = ({ open, onClose, applicant }) => {
    const getInitials = (name) => name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
    
    const getFullName = (applicant) => {
        if (applicant?.first_name || applicant?.last_name) {
            return `${applicant?.first_name || ''} ${applicant?.last_name || ''}`.trim();
        }

        return 'Unknown Applicant';
    };

    const parseAdditionalInfo = (str) => { try { return str ? JSON.parse(str) : {}; } catch { return {}; } };
    const combinedData = { ...applicant?.addition_data, ...parseAdditionalInfo(applicant?.additional_info) };

    const InfoField = ({ icon, label, value, color = BRAND_COLOR }) => (
        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2.5 }}>
            <Avatar sx={{ bgcolor: `${color}15`, color: color, width: 36, height: 36, mr: 2, borderRadius: '10px' }}>
                {icon}
            </Avatar>
            <Box>
                <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.65rem' }}>
                    {label}
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: '#1e293b' }}>
                    {value || '-'}
                </Typography>
            </Box>
        </Box>
    );

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: { borderRadius: RADIUS, maxHeight: '85vh', overflow: 'hidden' },
            }}
        >
            {/* Header - Styled like the Image Hero */}
            <Box sx={{ p: 4, background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)', position: 'relative', borderBottom: '1px solid #e2e8f0' }}>
                <IconButton onClick={onClose} sx={{ position: 'absolute', right: 16, top: 16 }}><Close /></IconButton>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Avatar
                        sx={{
                            width: 80, height: 80,
                            bgcolor: HEADER_COLOR,
                            fontSize: '2rem', fontWeight: 800,
                            boxShadow: '0 10px 20px rgba(99, 102, 241, 0.2)'
                        }}
                    >
                        {getInitials(getFullName(applicant))}
                    </Avatar>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
                            {getFullName(applicant)}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                            <Chip label={applicant?.post_applied_for || 'Candidate'} size="small" sx={{ bgcolor: '#fff', fontWeight: 600, border: '1px solid #e2e8f0' }} />
                            {/* <Chip label="New Lead" size="small" sx={{ bgcolor: ACCENT_ORANGE, color: '#fff', fontWeight: 600 }} /> */}
                        </Box>
                    </Box>
                </Box>
            </Box>

            <DialogContent sx={{ p: 4, bgcolor: '#ffffff' }}>
                <Grid container spacing={4}>
                    {/* Left Column: Personal */}
                    <Grid item xs={12} md={6}>
                        <Typography variant="subtitle2" sx={{ mb: 3, fontWeight: 800, color: BRAND_COLOR }}>CONTACT DETAILS</Typography>
                        <InfoField icon={<Email fontSize="small" />} label="Email" value={applicant?.email} />
                        <InfoField icon={<Phone fontSize="small" />} label="Phone" value={applicant?.phone} color="#10b981" />
                        <InfoField icon={<LocationOn fontSize="small" />} label="Location" value={applicant?.addition_data?.current_location} color={ACCENT_ORANGE} />
                    </Grid>

                    {/* Right Column: Professional */}
                    <Grid item xs={12} md={6}>
                        <Typography variant="subtitle2" sx={{ mb: 3, fontWeight: 800, color: BRAND_COLOR }}>PROFESSIONAL DATA</Typography>
                        <InfoField icon={<Business fontSize="small" />} label="Current CTC" value={applicant?.addition_data?.current_ctc} />
                        <InfoField icon={<AccessTime fontSize="small" />} label="Notice Period" value={applicant?.addition_data?.joining_availability} color="#8b5cf6" />
                        <InfoField icon={<CalendarToday fontSize="small" />} label="Experience" value={`${applicant?.experience_year || 0}y ${applicant?.experience_month || 0}m`} color="#f59e0b" />
                    </Grid>
                </Grid>

               {/* Social Links Section */}
{(
  combinedData?.linkedin_url ||
  combinedData?.github_url ||
  combinedData?.behance_url ||
  combinedData?.dribbble_url ||
  combinedData?.instagram_url ||
  combinedData?.x_url ||
  combinedData?.fb_url ||
  combinedData?.other_url
) && (
  <Box sx={{ mt: 4, p: 3, borderRadius: '20px', bgcolor: '#f8fafc' }}>
    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 800 }}>
      Online Profiles
    </Typography>

    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
      
      {combinedData?.linkedin_url && (
        <IconButton
          onClick={() => window.open(combinedData.linkedin_url, '_blank')}
          sx={{ bgcolor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <LinkedIn sx={{ color: '#0077B5' }} />
        </IconButton>
      )}

      {combinedData?.github_url && (
        <IconButton
          onClick={() => window.open(combinedData.github_url, '_blank')}
          sx={{ bgcolor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <GitHub sx={{ color: '#000' }} />
        </IconButton>
      )}

      {combinedData?.behance_url && (
        <IconButton
          onClick={() => window.open(combinedData.behance_url, '_blank')}
          sx={{ bgcolor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <Language sx={{ color: '#1769FF' }} />
        </IconButton>
      )}

      {combinedData?.dribbble_url && (
        <IconButton
          onClick={() => window.open(combinedData.dribbble_url, '_blank')}
          sx={{ bgcolor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <Language sx={{ color: '#EA4C89' }} />
        </IconButton>
      )}

      {combinedData?.instagram_url && (
        <IconButton
          onClick={() => window.open(combinedData.instagram_url, '_blank')}
          sx={{ bgcolor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <Instagram sx={{ color: '#E1306C' }} />
        </IconButton>
      )}

      {combinedData?.x_url && (
        <IconButton
          onClick={() => window.open(combinedData.x_url, '_blank')}
          sx={{ bgcolor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <Twitter sx={{ color: '#000' }} />
        </IconButton>
      )}

      {combinedData?.fb_url && (
        <IconButton
          onClick={() => window.open(combinedData.fb_url, '_blank')}
          sx={{ bgcolor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <Facebook sx={{ color: '#1877F2' }} />
        </IconButton>
      )}

      {combinedData?.other_url && (
        <IconButton
          onClick={() => window.open(combinedData.other_url, '_blank')}
          sx={{ bgcolor: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
        >
          <Language sx={{ color: BRAND_COLOR }} />
        </IconButton>
      )}

    </Box>
  </Box>
)}

            </DialogContent>

            <DialogActions sx={{ p: 3, borderTop: '1px solid #f1f5f9' }}>
                <Button 
                    onClick={onClose} 
                    variant="outlined" 
                    sx={{ 
                        borderRadius: '12px', 
                        textTransform: 'none', 
                        fontWeight: 700,
                        px: 4,
                        borderColor: '#e2e8f0',
                        color: '#64748b'
                    }}
                >
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
};