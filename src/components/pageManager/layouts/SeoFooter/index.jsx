import React from 'react';
import useSeoFooter from './useSeoFooter';
import { Button, Grid, Typography, IconButton, TextField } from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import SeoFooterTemplate from 'src/components/common/republicLayouts/seoFooterTemplate';

export const SEO_FOOTER_TYPES = {
    CATEGORY: 'CATEGORY',
    PAGE: 'PAGE',
    STORY: 'STORY',
};

function SeoFooter(props) {
    const {
        seoFooter,
        addSeoFooter,
        editingIndex,
        editingField,
        editedFields,
        setEditedFields,
        handleEditClick,
        handleFieldUpdate,
        handleDeleteClick,
        handleUpsertTags,

        fieldTitle,
    } = useSeoFooter(props);

    return (
        <>
            <Grid display="flex" justifyContent="end" mb={2}>
                <Button
                    sx={{ border: 2, borderRadius: 3 }}
                    onClick={() => addSeoFooter({ title: 'Add Title', tags: [] })}
                >
                    Add SEO Footer
                </Button>
            </Grid>
            <Grid>
                {seoFooter?.map((footer, index) => (
                    (footer && !footer?.isDeleted) && (
                        <>
                            <Grid container>
                                <Grid item xs={0.4} alignItems="center" justifyContent={'center'}>
                                    <IconButton onClick={() => handleDeleteClick(footer?._id)}>
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </Grid>
                                <Grid item xs={11}>
                                    <Grid key={index} container alignItems="center" spacing={1}>
                                        {Object.keys(editedFields).map((fieldKey) => (
                                            <Grid item alignItems="center" key={fieldKey}>
                                                {editingIndex === index && editingField === fieldKey ? (
                                                    <>
                                                        <TextField
                                                            value={editedFields[fieldKey]}
                                                            onChange={(e) =>
                                                                setEditedFields((prev) => ({
                                                                    ...prev,
                                                                    [fieldKey]: e.target.value,
                                                                }))
                                                            }
                                                            onBlur={() => handleFieldUpdate(footer?._id, fieldKey)}
                                                            onKeyDown={(e) =>
                                                                e.key === 'Enter' && handleFieldUpdate(footer?._id, fieldKey)
                                                            }
                                                            size="small"
                                                            variant="outlined"
                                                            autoFocus
                                                        />
                                                        <Typography variant="caption" marginLeft={3}>
                                                            Press Enter to save.
                                                        </Typography>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Grid container alignItems={'center'}>
                                                            <Typography variant={fieldKey === 'title' ? 'h6' : 'body2'}>{footer?.[fieldKey] || fieldTitle?.[fieldKey]}</Typography>
                                                            <IconButton onClick={() => handleEditClick(index, fieldKey, footer[fieldKey])}>
                                                                <EditIcon fontSize="small" />
                                                            </IconButton>
                                                        </Grid>
                                                    </>
                                                )}
                                            </Grid>
                                        ))}
                                        <Grid item xs={12}>
                                            <SeoFooterTemplate
                                                seoFooterData={footer?.tags}
                                                id={footer?._id}
                                                handleUpsertTags={handleUpsertTags}
                                            />
                                        </Grid>
                                    </Grid>
                                </Grid>
                            </Grid>
                        </>
                    )
                ))}
            </Grid>
        </>
    );
}

export default SeoFooter;