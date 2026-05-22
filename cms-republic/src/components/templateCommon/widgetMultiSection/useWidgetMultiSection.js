import { useForm } from "react-hook-form"
import { fieldSetWidgetValues, generateRequestBody, getFormFields } from "./Constants"
import { useEffect, useState } from "react"
import { SAVE_MODE, WIDGET_TYPE } from "src/utils/Constants"
import { MODULE } from "src/translations/constants"
import { useTranslation } from "src/translations/useTranslate"
import { CREATE_PAGE_SECTION, UPDATE_PAGE } from "src/services/http/EndPoints"
import { postApiCall, putApiCall } from "src/services/http/HttpClient"
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from "src/components/templateManager/Constants"

const useWidgetMultiSection = (props) => {


    // ** Custom Hooks
    const formTranslator = useTranslation(MODULE.commonEntities)?.pinContent

    // ** Props
    const { open, mode, handleClose, widgetDetails, pageDetails, getPageDetails, type } = props


    // generate Defualt Form Fields
    const [formFields, setFormFields] = useState(getFormFields(SAVE_MODE.CREATE, formTranslator, widgetDetails?.widgetType))


    const defaultValues = {
        title: '',
        widgetType: widgetDetails?.widgetType?.type,
    }
    const { control, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm({ defaultValues })

    // ** Methods
    const resetFormFieldsCloseModal = () => {
        reset()
        handleClose()
    }



    const performCreate = formData => {
        const responseHandler = {
            onResponseSuccess(response) {
                resetFormFieldsCloseModal()
                getPageDetails()
            }
        }
        if (type === 'PAGE') {

            postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, widgetDetails?.updatePinGroup), generateRequestBody(widgetDetails, formData, formFields), responseHandler)

        } else {


            postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, widgetDetails?.updatePinGroup, 'template'), generateRequestBody(widgetDetails, formData, formFields), responseHandler)
        }
    }

    const performUpdate = formData => {
        const responseHandler = {
            onResponseSuccess(response) {
                resetFormFieldsCloseModal()
                getPageDetails()
            }
        }
        if (type === 'PAGE') {
            putApiCall(UPDATE_PAGE(pageDetails?._id, widgetDetails?.parentWidgetType?.endpointKey), generateRequestBody(widgetDetails, formData, formFields), responseHandler)

        } else {
            putApiCall(UPDATE_PAGE(pageDetails?._id, widgetDetails?.parentWidgetType?.endpointKey, 'template'), generateRequestBody(widgetDetails, formData, formFields), responseHandler)

        }
    }



    const onSubmit = formData => {

   
        if (mode === SAVE_MODE.UPDATE) {
            performUpdate(formData)
        } else if (mode === SAVE_MODE.CREATE) {
            performCreate(formData)
        }
    }

    const setInitialValues = (widgetDetails) => {
        if (widgetDetails) {

          const updatedFormFields = getFormFields(mode, formTranslator, widgetDetails?.widgetType);
      

          setFormFields(updatedFormFields);

          commonFieldSetValues(updatedFormFields, widgetDetails, setValue);
      

          setValue(updatedFormFields?.widgetType?.name, widgetDetails?.widgetType?.type);    
        
          const extraFieldsKeys = Object.keys(updatedFormFields).reduce((result, key) => {
            if (updatedFormFields[key]?.group) {
              result.push(key);
            }
            
            return result; 
          }, []);
      
     
  
          fieldSetWidgetValues(extraFieldsKeys, updatedFormFields, widgetDetails, setValue);
        }
      };


    useEffect(() => {
        if (open && widgetDetails) {
            setInitialValues(widgetDetails)
        }
    }, [open, widgetDetails?.widgetType])




    return {
        formTranslator,

        // ** States
        open,
        mode,
        handleClose,
        pageDetails,
        getPageDetails,


        // form and form control,
        formFields,
        control,
        handleSubmit,
        errors,
        reset,

        setValue,

        // Methods
        resetFormFieldsCloseModal,
        onSubmit
    }
}

export default useWidgetMultiSection