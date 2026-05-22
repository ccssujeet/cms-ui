import { SAVE_MODE, USER_ROLE, WIDGET_TEMPLATE_TYPE, WIDGET_TEMPLATE_TYPE_FORM, WIDGET_TEMPLATE_TYPE_GRID, WIDGET_TYPE } from 'src/utils/Constants'

export const allowedUsers = [USER_ROLE.SUPER.key, USER_ROLE.ADMIN.key, USER_ROLE.LEADS.key]

export const allowedUsersToManageAdSection = [USER_ROLE.SUPER.key, USER_ROLE.ADMIN.key, USER_ROLE.LEADS.key, USER_ROLE.AD_OPS.key]


export const pageManagerConfig = (userRole, widgetType = "") => {

  return {
    category: {
      actions: {
        sectionMovability: allowedUsers.includes(userRole),
        subSectionMovability: allowedUsers.includes(userRole),

        allowVisibilityToggle: widgetType === WIDGET_TYPE.PIN_ADS?.type ? allowedUsersToManageAdSection?.includes(userRole) : ![USER_ROLE.AD_OPS.key].includes(userRole),
        add: {
          section: {
            allowed: allowedUsers.includes(userRole),
            subSection: {
              allowed: allowedUsers.includes(userRole)
            }
          }
        },
        update: {
          section: {
            allowed: widgetType === WIDGET_TYPE.PIN_ADS?.type ? allowedUsersToManageAdSection?.includes(userRole) : ![USER_ROLE.AD_OPS.key].includes(userRole),
            subSection: {
              allowed: widgetType === WIDGET_TYPE.PIN_ADS?.type ? allowedUsersToManageAdSection?.includes(userRole) : true
            }
          }
        },
        delete: {
          section: {
            allowed: allowedUsers.includes(userRole),
            subSection: {
              allowed: allowedUsers.includes(userRole)
            }
          }
        },
      }
    },
    page: {
      actions: {
        sectionMovability: allowedUsers.includes(userRole),
        subSectionMovability: allowedUsers.includes(userRole),

        allowVisibilityToggle: widgetType === WIDGET_TYPE.PIN_ADS?.type ? allowedUsersToManageAdSection?.includes(userRole) : ![USER_ROLE.AD_OPS.key].includes(userRole),
        add: {
          section: {
            allowed: allowedUsers.includes(userRole),
            subSection: {
              allowed: allowedUsers.includes(userRole)
            }
          }
        },
        update: {
          section: {
            allowed: widgetType === WIDGET_TYPE.PIN_ADS?.type ? allowedUsersToManageAdSection?.includes(userRole) : ![USER_ROLE.AD_OPS.key].includes(userRole),
            subSection: {
              allowed: widgetType === WIDGET_TYPE.PIN_ADS?.type ? allowedUsersToManageAdSection?.includes(userRole) : true
            }
          }
        },
        delete: {
          section: {
            allowed: allowedUsers.includes(userRole),
            subSection: {
              allowed: allowedUsers.includes(userRole)
            }
          }
        },
      }
    },
    listing: {
      allowTemplateUpdate: allowedUsers.includes(userRole),
      allowPageCreation: allowedUsers.includes(userRole)
    },
  }
}




export function commonFieldConfig(mode, formFieldTranslation) {
  return {
    title: {
      visibility: true,
      disabled: false,
      display: formFieldTranslation?.title,
      name: 'title',
      rules: { required: false }
    },
    subTitle: {
      visibility: false,
      disabled: false,
      display: formFieldTranslation?.subTitle,
      name: 'subTitle',
      rules: { required: false }
    },
    moreUrl: {
      visibility: true,
      disabled: false,
      display: formFieldTranslation?.redirectUrl,
      name: 'moreUrl',
      rules: { required: false }
    },
    template: {
      visibility: true,
      display: formFieldTranslation?.selectTemplate,
      name: 'template',
      rules: { required: false },
      options: Object.values(WIDGET_TEMPLATE_TYPE)?.filter(eachType => eachType.status)
    },
    mTemplate: {
      visibility: true,
      display: formFieldTranslation?.mSelectTemplate,
      name: 'mTemplate',
      rules: { required: false },
      options: Object.values(WIDGET_TEMPLATE_TYPE)?.filter(eachType => eachType.status)
    },
    templateType: {
      display: formFieldTranslation?.templateType,
      name: 'templateType',
      rules: { required: false },
      visibility: true,
      options: Object.values(WIDGET_TEMPLATE_TYPE_FORM)?.filter(eachType => eachType.status)
    },
    mTemplateType: {
      display: formFieldTranslation?.mTemplateType,
      name: 'mTemplateType',
      rules: { required: false },
      visibility: true,
      options: Object.values(WIDGET_TEMPLATE_TYPE_FORM)?.filter(eachType => eachType.status)
    },
    dGrid: {
      display: formFieldTranslation?.dGrid,
      name: 'dGrid',
      rules: { required: false },
      visibility: true,
      options: Object.values(WIDGET_TEMPLATE_TYPE_GRID)
    },
    mGrid: {
      display: formFieldTranslation?.mGrid,
      name: 'mGrid',
      rules: { required: false },
      visibility: true,
      options: Object.values(WIDGET_TEMPLATE_TYPE_GRID)
    },
    dDataCol: {
      display: formFieldTranslation?.dDataCol,
      name: 'dDataCol',
      rules: { required: false },
      visibility: true,
      options: Object.values(WIDGET_TEMPLATE_TYPE_GRID)
    },
    mDataCol: {
      display: formFieldTranslation?.mDataCol,
      name: 'mDataCol',
      rules: { required: false },
      visibility: true,
      options: Object.values(WIDGET_TEMPLATE_TYPE_GRID)
    },
    sectionName: {
      visibility: true,
      display: formFieldTranslation?.name,
      name: 'name',
      rules: { required: false }
    },
    widgetType: {
      visibility: mode === SAVE_MODE.CREATE,
      disabled: true,
      display: formFieldTranslation?.widgetType,
      name: 'widgetType',
      rules: { required: false },
      options: Object.values(WIDGET_TYPE)
    },
    primaryColor: {
      visibility: true,
      display: formFieldTranslation?.primaryColor,
      name: 'primaryColor',
      rules: { required: false }
    },
    secondaryColor: {
      visibility: true,
      display: formFieldTranslation?.secondaryColor,
      name: 'secondaryColor',
      rules: { required: false }
    },
    bgColor: {
      visibility: true,
      display: formFieldTranslation?.bgColor,
      name: 'bgColor',
      rules: { required: false }
    },
    headerColor: {
      visibility: true,
      display: formFieldTranslation?.headerColor,
      name: 'headerColor',
      rules: { required: false }
    },
    headerBgColor: {
      visibility: true,
      display: formFieldTranslation?.headerBgColor,
      name: 'headerBgColor',
      rules: { required: false }
    },
    cardBgColor: {
      visibility: true,
      display: formFieldTranslation?.cardBgColor,
      name: 'cardBgColor',
      rules: { required: false }
    },
    headerLogo: {
      visibility: true,
      display: formFieldTranslation?.headerLogo,
      name: 'headerLogo',
      rules: { required: false }
    }
  }
}


export function commonFieldConfigRequestGenerator(formFields, formData) {
  const formDataKeys = [
    'sectionName',
    'template',
    'mTemplate',
    'templateType',
    'mTemplateType',
    'dGrid',
    'mGrid',
    'dDataCol',
    'mDataCol',
    'primaryColor',
    'secondaryColor',
    'bgColor',
    'headerColor',
    'headerBgColor',
    'cardBgColor',
    'headerLogo'
  ];

  let body = formDataKeys.reduce((accumulator, key) => {
    const formField = formFields?.[key];
    const value = formField ? formData[formField.name] : null;
    accumulator[formField?.name] = value;

    return accumulator;

  }, {});

  return body
}

// setValue(formFields?.widgetType?.name, liveTvDetails?.widgetType?.type)
export const commonFieldSetValues = (formFields, liveTvDetails, control) => {
  const formDataKeys = [
    'sectionName',
    'template',
    'mTemplate',
    'templateType',
    'mTemplateType',
    'dGrid',
    'mGrid',
    'dDataCol',
    'mDataCol',
    'primaryColor',
    'secondaryColor',
    'bgColor',
    'headerColor',
    'headerBgColor',
    'cardBgColor',
    'headerLogo'
  ];

  formDataKeys.forEach(key => {
    const formField = formFields?.[key];
    const value = liveTvDetails?.[formField?.name];
    control(formField?.name, value);
  });
}

export const sizes = {
  1: 4,
  2: 8,
  3: 12
}

export const minWidth = {
  1: {
    3: "100%"
  },
  2: {
    2: "75%",
    3: "50%"
  },
  3: {
    1: "100%",
    2: "50%",
    3: "30%"
  }
}
