import React from 'react'
import { FormControl, FormHelperText, Grid, TextField, Select, MenuItem, InputLabel } from '@mui/material'
import RTextEditor from 'src/components/common/input/RTextEditor'
import { InputTypes } from 'src/utils/Constants'
import RTextField from 'src/components/common/input/RTextField'

const DynamicFormFields = ({ control, errors, formFields }) => {
  return (
    <>

      {Object.keys(formFields).map((key) => {
        const field = formFields[key]

        return (
          <>    
            {field.type == InputTypes.TEXTEDITOR && (
              <Grid item sm={field.size} >
                <RTextEditor
                  name={field.name}
                  label={field.display}
                  control={control}
                  errors={errors}
                  rules={field.rules}
                />
              </Grid>
            )}

            {field.type === InputTypes.TEXT && (
              <Grid item sm={field.size} >
                <RTextField
                  name={field.name}
                  label={field.display}
                  control={control}
                  errors={errors}
                  rules={field.rules}
                />
              </Grid>
            )}

          </>
        )
      })}
    </>
  )
}

export default DynamicFormFields
