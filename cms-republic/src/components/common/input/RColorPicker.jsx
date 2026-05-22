import { FormControl, FormHelperText, IconButton, Stack, TextField } from '@mui/material';
import { Controller } from 'react-hook-form';
import { useTheme } from '@mui/material/styles'
import { useEffect, useState } from 'react';
import NotInterestedIcon from '@mui/icons-material/NotInterested';


const RColorPicker = ({ name, control, label, errors, rules, onChange }) => {
  const [color, setColor] = useState(null); // Set initial color to defaultValue
  const theme = useTheme();

  const handleClear = () => {
    setColor(null);
    alert(color);
  };

  // useEffect(() => {
  //   // Set initial color value from control when component mounts
  //   const initialValue = control?.getValues(name);
  //   setColor(initialValue);
  // }, [control]);


  return (

    <FormControl fullWidth>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { value, onChange } }) => (
          <TextField type={'text'} value={value} label={label} onChange={onChange} error={Boolean(errors[name])} />
        )}
      />
      {errors[name] && (
        <FormHelperText sx={{ color: 'error.main' }}>{errors[name].message || 'This field is required'}</FormHelperText>
      )}
    </FormControl>

  )



  // return (
  //   <FormControl fullWidth >
  //     <Controller
  //       name={name}
  //       control={control}
  //       render={({ field: { value, onChange } }) => (
  //         <Stack spacing={{ xs: 1, sm: 2 }} direction="row" useFlexGap flexWrap="wrap"  >
  //           <TextField
  //             sx={{ minWidth: '80%' }}
  //             label={label}
  //             type='color'
  //             value={color}
  //             rules={rules}
  //             onChange={e => {
  //               onChange(e.target.value);
  //               setColor(e.target.value);
  //             }}
  //             InputProps={{
  //               style: {
  //                 color: theme.palette.getContrastText(color || '####') // Use nullish coalescing operator here too
  //               }
  //             }}
  //           />
  //           <IconButton onClick={handleClear} aria-label="clear color">
  //             <NotInterestedIcon />
  //           </IconButton>
  //         </Stack>
  //       )}
  //     />
  //     {errors[name] && (
  //       <FormHelperText sx={{ color: 'error.main' }}>{errors[name].message || 'This field is required'}</FormHelperText>
  //     )}
  //   </FormControl>
  // );
};

export default RColorPicker;
