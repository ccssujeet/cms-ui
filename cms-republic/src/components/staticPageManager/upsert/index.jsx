import {
    Button,
    Card,
    CardContent,
    CardHeader,
    Checkbox,
    FormControl,
    FormControlLabel,
    FormHelperText,
    Grid,
    TextField,
    Typography
} from '@mui/material'
import { Controller } from 'react-hook-form'

import { HEADING_STYLE, SAVE_MODE } from 'src/utils/Constants'
import { RepublicEditor } from 'src/components/common/ckEditor/RepublicEditor'
import useUpsertStaticPage from "./useUpsertStaticPage";
import SeoInfo from "../../categoryManager/upsertCategory/layouts/seo";
import { formFields } from './Constants';
import { generateSlug } from 'src/utils';
import RepublicSpinner from 'src/components/common/spinner';

const UpsertStaticPage = props => {
    const { mode } = props

    const isCreateMode = mode === SAVE_MODE.CREATE

    const {
        control,
        errors,
        handleSubmit,
        resetValues,
        setValue,
        watch,

        handleSaveStaticPage,

        loading,

        staticPageTranslation,

        setEditorDescription
    } = useUpsertStaticPage(props)

    const upsertstaticPageTranslation = staticPageTranslation?.upsert
    const formFieldsTranslation = staticPageTranslation?.upsert?.formField
    const actionStaticPageTranslation = staticPageTranslation?.action
    const sectionTranslation = staticPageTranslation?.upsert?.section

    return (
        <Card style={{ height: '100%' }}>
            <CardHeader title={upsertstaticPageTranslation?.[mode?.key].title} />
            <CardContent>
                <form noValidate onSubmit={handleSubmit(handleSaveStaticPage)}>
                    <Grid container spacing={12}>
                        <Grid item xs={12}>
                            <Card>
                                <CardHeader
                                    title={<Typography sx={HEADING_STYLE}>{sectionTranslation?.detail}</Typography>}>
                                </CardHeader>
                                <CardContent>
                                    <Grid container spacing={5}>
                                        <Grid item xs={12} sm={6}>
                                            <FormControl fullWidth>
                                                <Controller
                                                    name={formFields.title.name}
                                                    control={control}
                                                    rules={formFields.title.rules}
                                                    render={({ field: { value, onChange } }) => (
                                                        <TextField
                                                            required
                                                            value={value}
                                                            label={formFieldsTranslation?.title}
                                                            onChange={(event) => {
                                                                onChange(event)
                                                                setValue('meta_title', event?.target?.value)
                                                                if (mode === SAVE_MODE.CREATE) {
                                                                    setValue(formFields?.slug?.name, generateSlug(event?.target?.value))
                                                                }
                                                            }}
                                                            helperText={`${value?.length ?? 0}/${formFields?.title?.rules?.maxLength?.value ?? 0}`}
                                                            error={Boolean(errors?.[formFields.title.name])}
                                                        />
                                                    )}
                                                />
                                                {errors?.[formFields.title.name] && (
                                                    <FormHelperText sx={{ color: 'error.main' }}>{errors?.[formFields.title.name]?.message}</FormHelperText>
                                                )}
                                            </FormControl>
                                        </Grid>
                                        <Grid item xs={12} sm={6} display={'flex'} justifyContent={'center'}>
                                            <FormControl>
                                                <Controller
                                                    name={formFields.enable.name}
                                                    control={control}
                                                    rules={formFields.enable.rules}
                                                    render={({ field: { value, onChange } }) => (
                                                        <FormControlLabel
                                                            label={formFieldsTranslation?.enable(value)}
                                                            sx={errors?.[formFields.enable.name] ? { color: 'error.main' } : null}
                                                            control={
                                                                <Checkbox
                                                                    checked={value}
                                                                    onChange={onChange}
                                                                    sx={errors?.[formFields.enable.name] ? { color: 'error.main' } : null}
                                                                />
                                                            }
                                                        />
                                                    )}
                                                />
                                                {errors?.[formFields.enable.name] && (
                                                    <FormHelperText sx={{ color: 'error.main' }}>{errors?.[formFields.enable.name]?.message}</FormHelperText>
                                                )}
                                            </FormControl>
                                        </Grid>
                                        <Grid item xs={12}>
                                            <FormControl fullWidth>
                                                <Controller
                                                    name={formFields.slug.name}
                                                    control={control}
                                                    rules={formFields.slug.rules}
                                                    render={({ field: { value, onChange } }) => (
                                                        <TextField
                                                            disabled={mode?.type === SAVE_MODE.UPDATE.type}
                                                            required
                                                            label={`${formFieldsTranslation?.slug}`}
                                                            value={value}
                                                            onChange={onChange}
                                                            helperText={`${value?.length ?? 0}/${formFields?.slug?.rules?.maxLength?.value ?? 0}`}
                                                            error={Boolean(errors?.[formFields.slug.name])}
                                                        />
                                                    )}
                                                />
                                                {errors?.[formFields.slug.name] && <FormHelperText sx={{ color: 'error.main' }}>{errors?.[formFields.slug.name]?.message}</FormHelperText>}
                                            </FormControl>
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12}>
                            <SeoInfo
                                formFieldsTranslation={formFieldsTranslation?.seo?.formField}
                                sectionTranslation={sectionTranslation}
                                control={control}
                                errors={errors}
                                watch={watch}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Card>
                                <CardHeader
                                    title={<Typography sx={HEADING_STYLE}>{sectionTranslation?.mainContent}</Typography>}>
                                </CardHeader>
                                <CardContent>
                                    <FormControl fullWidth>
                                        <Controller
                                            name={formFields?.description?.name}
                                            control={control}
                                            rules={formFields?.description?.rules}
                                            render={({ field: { value, onChange } }) => (
                                                <RepublicEditor
                                                    placeholder={formFieldsTranslation?.description}
                                                    height={'90vh'}
                                                    
                                                    /* Enforcing default values by passing "{}" */
                                                    editorConfig={{ toolbar: { shouldNotGroupWhenFull: true }, heading: {} }}
                                                    value={value}
                                                    onChange={data => {
                                                        onChange(data)
                                                        setEditorDescription(data)
                                                    }}
                                                    error={Boolean(errors?.[formFields?.description?.name])}
                                                />
                                            )}
                                        />
                                        {errors?.[formFields?.description?.name] && (
                                            <FormHelperText sx={{ color: 'error.main' }}>{errors?.[formFields?.description?.name]?.message}</FormHelperText>
                                        )}
                                    </FormControl>
                                </CardContent>
                            </Card>
                        </Grid>

                        {isCreateMode && (
                            <Grid item xs={2}>
                                <Button
                                    fullWidth
                                    type='reset'
                                    onClick={() => {
                                        resetValues()
                                    }}
                                    variant='outlined'
                                >
                                    {actionStaticPageTranslation?.reset}
                                </Button>
                            </Grid>
                        )}
                        <Grid item xs={2}>
                            <Button fullWidth disabled={loading} type='submit' variant='contained'>
                                {actionStaticPageTranslation?.[mode?.key]}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
            <RepublicSpinner open={loading} />
        </Card>
    )
}

export default UpsertStaticPage
