// ** React Imports
import { Fragment, useEffect, useState } from 'react'

import { useRouter } from 'next/router'

// ** MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Stepper from '@mui/material/Stepper'
import Typography from '@mui/material/Typography'

// ** Third Party Imports
import { useForm } from 'react-hook-form'
import * as yup from 'yup'

// ** Custom Components Imports
import StepperCustomDot from './StepperCustomDot'

// ** Styled Components
import StepperWrapper from 'src/@core/styles/mui/stepper'

import UserConfirmation from 'src/pages/admin/formComponent/userConfirmation'
import UserForm from 'src/pages/admin/formComponent/userForm'
import UserPermission from 'src/pages/admin/formComponent/userPermission'

// ** Hooks
import { useAuth } from 'src/hooks/useAuth'

// List of roles that have superadmin privileges
const SUPER_ADMIN_ROLES = ['SUPER', 'super']

// ** Helper Function
import { convertToRelativePath } from 'src/helper/helper'

// api import
import { checkAvailable, getObject, userAdd, userUpdate } from 'src/services/api/user'

import { successMsgWithRedirect } from 'src/helper/alert-message'
import { PATH } from 'src/router/Path'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { REGEX_HELPER, getFullImageUrl } from 'src/utils'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import RepublicSpinner from 'src/components/common/spinner'

const steps = translation => {
  return [
    {
      title: translation?.one?.title,
      subtitle: translation?.one?.subtitle
    },
    {
      title: translation?.two?.title,
      subtitle: translation?.two?.subtitle
    }
  ]
}

//message
const defaultValues = {
  firstName: '',
  lastName: '',
  email: '',
  description: '',
  accessType: '',
  accountType: '',
  domain: ['H'],
  status: 'ACTIVE',
  designation: '',
  permissions: [],
  image: null,
  bannerImage: null,
  type: '',
  position: '',
  gender: 'Male',
  dob: '',
  facebook: '',
  twitter: '',
  linkedin: '',
  instagram: '',
  youtube: '',
  threads: '',
  pinterest: '',
  wikipedia: ''
}

const defaultError = yup.object().shape({
  firstName: yup.string().required('First Name is required'),
  lastName: yup.string().required('Last Name is required'),
  email: yup
    .string()
    .email('Please enter valid email address')
    .required('Email is required')
    .matches(REGEX_HELPER.email, 'Please enter valid email address'),
  description: yup.string().required('Description is required'),
  accessType: yup.string().required('Access Type is required'),
  type: yup.string().required('Please select account type'),
  image: yup.object().shape({}).required('Image is required'),
  bannerImage: yup.object().shape({}).required('Banner Image is required'),
  domain: yup
    .array()
    .min(1, 'Select at least one Option')
    .max(1, 'Select Only one Option')
    .required('Domain is required')
})

const StepperLinearWithValidation = props => {
  // ** States

  const router = useRouter()
  const { id } = router.query

  const [activeStep, setActiveStep] = useState(0)
  const [objectId, setObjectId] = useState(id)
  const [user, setUser] = useState(defaultValues)
  const [imgSrc, setImgSrc] = useState(null)
  const [pickedMedia, setPickedMedia] = useState(null)
  const [mediaModalType, setMediaModalType] = useState()
  const [loading, setLoading] = useState(false)
  const userManagementTranslation = useTranslation(MODULE.userManagement)

  const { user: authUser } = useAuth()

  // Handle Stepper
  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1)
  }

  // ** Hooks
  const {
    control,
    setError,
    clearErrors,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm({ defaultValues, mode: 'onChange' })

  let getUserDetails = async id => {
    const response = await getObject(id, err => { })

    reset(response?.data)
    setUser(response?.data)

    if (response.data?.image) {
      setImgSrc(getFullImageUrl(response.data?.image?.filePath))

      // setPickedMedia({ image: response?.data?.image })
    }

    return response.data
  }

  useEffect(() => {
    if (objectId) {
      getUserDetails(objectId)
    }
  }, [])

  const onSubmit = async function (data) {
    data.accountType = data?.accessType

    // For SUPER admin, set domain based on their own domain
    // For other admins, inherit domain from the creator
    const isSuperAdmin = SUPER_ADMIN_ROLES.includes(authUser?.accessType)
    if (isSuperAdmin && authUser?.domain) {
      data.domain = authUser.domain
    } else if (!isSuperAdmin && authUser?.domain) {
      data.domain = authUser.domain
    }

    if (objectId) {
      // For existing user, just move to next step without calling API
      // The API call will be made in the final step (onHandleWithVerificationSubmit)
      // Preserve the permissions that were set when role changed
      setUser(prevUser => ({
        ...prevUser,
        ...data,

        // Keep the permissions from prevUser if they were already reset due to role change
        permissions: prevUser.permissions
      }))
      setActiveStep(activeStep + 1)
    } else {
      let response = await checkAvailable(data, error => {
        if (error.response.status == 400 || error.response.status == 422) {
          const errors = error.response.data.error
          Object.keys(errors).forEach(fieldName => {
            setError(fieldName, {
              type: 'manual',
              message: errors[fieldName]
            })
          })
        }
      })

      if (response && response.statusCode == 200) {
        data.profilePicture = convertToRelativePath(imgSrc)
        setUser(data)
        setActiveStep(activeStep + 1)
      }
    }
  }

  const onHandleWithVerificationSubmit = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        successMsgWithRedirect(response.message, router, PATH.USER_LIST)
      },
      onResponseFailed(errors) {
        setLoading(false)
        if (errors) {
          Object.keys(errors)?.forEach(fieldName => {
            setError(fieldName, {
              type: 'manual',
              message: errors[fieldName]
            })
          })
        }
      },
      onResponseError() {
        setLoading(false)
      }
    }

    if (user._id) {
      // Update existing user
      putApiCall(`admin/${user._id}`, user, responseHandler)
    } else {
      // Create new user
      postApiCall(`admin/create`, user, responseHandler)
    }
  }

  const getStepContent = step => {
    switch (step) {
      case 0:
        return (
          <>
            <UserForm
              user={user}
              setUser={setUser}
              objectId={objectId}
              setObjectId={setObjectId}
              activeStep={activeStep}
              setActiveStep={setActiveStep}
              handleSubmit={handleSubmit}
              onSubmit={onSubmit}
              control={control}
              errors={errors}
              imgSrc={imgSrc}
              setImgSrc={setImgSrc}
              pickedMedia={pickedMedia}
              setValue={setValue}
              watch={watch}
              setError={setError}
              clearErrors={clearErrors}
              setPickedMedia={setPickedMedia}
              mediaModalType={mediaModalType}
              setMediaModalType={setMediaModalType}
            />
          </>
        )
      case 1:
        return (
          <>
            <UserPermission
              user={user}
              setUser={setUser}
              handleBack={handleBack}
              activeStep={activeStep}
              setActiveStep={setActiveStep}
              setError={setError}
            />
          </>
        )
      case 2:
        return (
          <>
            <UserConfirmation
              user={user}
              setUser={setUser}
              handleBack={handleBack}
              activeStep={activeStep}
              setActiveStep={setActiveStep}
              setError={setError}
              onSubmit={onSubmit}
            />
          </>
        )
      default:
        return null
    }
  }

  const renderContent = () => {
    if (activeStep === steps(userManagementTranslation?.upsert?.step)?.length) {
      return (
        <Fragment>
          <UserConfirmation
            user={user}
            setUser={setUser}
            handleBack={handleBack}
            activeStep={activeStep}
            setActiveStep={setActiveStep}
            setError={setError}
            onSubmit={onSubmit}
            onHandleWithVerificationSubmit={onHandleWithVerificationSubmit}
          />
        </Fragment>
      )
    } else {
      return getStepContent(activeStep)
    }
  }

  return (
    <Card>
      <CardContent>
        <StepperWrapper>
          <Stepper activeStep={activeStep}>
            {steps(userManagementTranslation?.upsert?.step)?.map((step, index) => {
              const labelProps = {}

              return (
                <Step key={index}>
                  <StepLabel {...labelProps} StepIconComponent={StepperCustomDot}>
                    <div className='step-label'>
                      <Typography className='step-number'>{`0${index + 1}`}</Typography>
                      <div>
                        <Typography className='step-title'>{step.title}</Typography>
                        <Typography className='step-subtitle'>{step.subtitle}</Typography>
                      </div>
                    </div>
                  </StepLabel>
                </Step>
              )
            })}
          </Stepper>
        </StepperWrapper>
      </CardContent>

      <Divider sx={{ m: '0 !important' }} />

      <CardContent>{renderContent()}</CardContent>
      <RepublicSpinner open={loading} />
    </Card>
  )
}

export default StepperLinearWithValidation
