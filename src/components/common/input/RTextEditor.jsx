import React from 'react'
import { Controller } from 'react-hook-form'
import { FormControl, TextField, FormHelperText } from '@mui/material'
import { RepublicEditor } from '../ckEditor/RepublicEditor'



const RTextEditor = ({ name, label, value: customValue, control, errors, rules, type = 'text', onValueChange, disabled = false, description,  height }) => {


    return (
        <>
            <FormControl fullWidth>
                <Controller
                    name={name}
                    control={control}
                    rules={rules}
                    render={({ field: { value, onChange } }) => (
                        <RepublicEditor
                            placeholder={label ?? 'description'}
                            height={height ?? '30vh'}

                            /* Enforcing default values by passing "{}" */
                            editorConfig={{ toolbar: { shouldNotGroupWhenFull: true }, heading: {} }}
                            value={value ?? ''}
                            onChange={data => {
                                onChange(data)
                            }}
                            error={Boolean(errors?.[name])}
                        />
                    )}
                />
                {errors[name] && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors[name].message || 'This field is required'}</FormHelperText>
                )}
            </FormControl>
        </>
    )

}

export default RTextEditor