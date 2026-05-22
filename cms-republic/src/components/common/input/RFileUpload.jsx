import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import React, { useEffect, useState } from 'react';
import { FormControl, FormHelperText, IconButton, InputLabel, Input, Typography, Stack, Button } from '@mui/material';
import { Controller } from 'react-hook-form';
import Icon from 'src/@core/components/icon'
import { postApiCall } from 'src/services/http/HttpClient';
import { getFullImageUrl } from 'src/utils';
import Link from 'next/link';

function RFileUpload({ name, label, control, errors, rules, accept, setValue }) {
    const [file, setFile] = useState(null);

    const handleFileChange = (e, onChange) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile)

    }

    const handleUpload = async () => {
        if (!file) return;
        const formDataRequestBody = new FormData();
        formDataRequestBody.append('file', file);
        formDataRequestBody.append('hidden', true);
        formDataRequestBody.append('directory', 'asset');

        const responseHandler = {
            onResponseSuccess(response) {
                let uploadedPath = response?.data?.filePath
                setValue(name, uploadedPath)
            },
            onResponseFailed() {
                reject(err)
            },
            onResponseError() {
                reject('error')
            }
        }
        postApiCall(`${getRuntimeEnv('NEXT_PUBLIC_IMAGEURL')}file/uploadImage`, formDataRequestBody, responseHandler)
    }

    return (
        <>
            <InputLabel>{label}</InputLabel>
            <FormControl fullWidth>
                <Controller
                    name={name}
                    control={control}
                    rules={rules}
                    render={({ field: { value, onChange } }) => (
                        <Stack spacing={{ xs: 1, sm: 2 }} direction="row" useFlexGap flexWrap="wrap"  >
                            <Input
                                type="file"
                                onChange={handleFileChange}
                                inputProps={{ accept }}
                            />
                            <IconButton variant='secondary' onClick={handleUpload} > <Icon icon='ic:baseline-upload' /></IconButton>

                            {value && <>
                                <Link href={getFullImageUrl(value, true)} target="_blank">
                                    <IconButton variant='secondary' >
                                        <Icon icon='ic:baseline-download' />
                                    </IconButton>
                                </Link>
                            </>}

                        </Stack>
                    )}
                />
                {errors[name] && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[name].message || 'Please upload a file'}
                    </FormHelperText>
                )}

            </FormControl>
        </>
    );
}

export default RFileUpload;
