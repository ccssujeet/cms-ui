import { commonFieldConfig, commonFieldConfigRequestGenerator } from "src/components/templateManager/Constants"
import {
    InputTypes,
    WIDGET_TYPE
} from 'src/utils/Constants'



export const getFormFields = (mode, translation, widgetType) => {
    const formFieldsTranslation = translation?.formField
    let formFields = {}

    if (widgetType === WIDGET_TYPE.PIN_CONTENT) {
        formFields = {
            content: {
                extra: 1,
                group: 1,
                disabled: false,
                size: 12,
                columnSize: 12,
                type: InputTypes.TEXTEDITOR,
                name: 'content',
                display: 'content',
                rules: {
                    required: "Content is required"
                }
            }
        }
    } else if (widgetType === WIDGET_TYPE.PIN_SHORTCODE) {
        formFields = {
            shortCode: {
                extra: 1,
                group: 1,
                disabled: false,
                size: 6,
                columnSize: 12,
                type: InputTypes.TEXT,
                name: 'shortCode',
                display: 'shortCode',
                rules: {
                    required: "shortCode is required"
                }
            }
        }
    }

    return {
        ...commonFieldConfig(mode, formFieldsTranslation),
        ...formFields
    }
}


export const generateRequestBody = (widgetDetails, formData, formFields) => {
    let data = {}

    // Function to get the section and group ID structure
    const getId = () => {
        if (widgetDetails?.parentWidgetId) {
            // Parent widget id is the main section id
            return { sectionId: widgetDetails?.parentWidgetId, groupId: widgetDetails?._id ?? widgetDetails?.id }
        } else {
            return { sectionId: widgetDetails?._id ?? widgetDetails?.id }
        }
    }

    // Loop through the form fields and map them dynamically to the request body
    Object.keys(formFields).forEach(key => {
        const field = formFields[key];
        if (field?.name && formData?.[field?.name] !== undefined) {
            // Add field data to the request if it exists in formData
            data[field.name] = formData[field.name];
        }
    });

    // Merge the dynamically mapped fields with common fields and IDs
    data = {
        ...data, // Ensure we keep the dynamic fields added above
        ...getId(),
        [formFields?.widgetType?.name]: widgetDetails?.widgetType?.type,  // Handle widgetType field if it's present
        ...commonFieldConfigRequestGenerator(formFields, formData), // Add common fields to the request
    }



    return data
}



export const fieldSetWidgetValues = (formDataKeys, formFields, data, control) => {
    formDataKeys.forEach(key => {
        const formField = formFields?.[key];
        const value = data?.[formField?.name];
        control(formField?.name, value);
    });
}