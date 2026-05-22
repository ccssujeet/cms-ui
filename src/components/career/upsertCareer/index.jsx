import { Button, Card, CardContent, CardHeader, Checkbox, FormControl, FormControlLabel, FormHelperText, Grid, InputLabel, MenuItem, Select, TextField } from "@mui/material"
import useUpsertCareer from "./useUpsertCareer"
import { Controller } from "react-hook-form"
import { CAREER_TYPE, FILTERED_LANGUAGE, STATES, CITIES } from "src/utils/Constants"
import { formField } from "./constant"
import { RepublicEditor } from "src/components/common/ckEditor/RepublicEditor"
import RepublicSpinner from "src/components/common/spinner"
import { useEffect, useState } from "react"
import { GET_DEPARTMENT_LIST } from "src/services/http/EndPoints"
import { getApiCall } from "src/services/http/HttpClient"
import { formatForDateTimeLocal } from "src/utils"

const UpsertCareer = (props) => {
  // ** Props
  const { saveMode } = props

  // ** Custom hooks
  const {
    loading,
    control,
    errors,
    handleSubmit,
    upsertCareer,
    watch,
    setValue,
    getValues
  } = useUpsertCareer(props)


  // ** Departments state
  const [departments, setDepartments] = useState([])

  // ** Fetch department list
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const responseHandler = {
          onResponseSuccess(res) {
            console.log("Raw department API response:", res)

            const deptList =
              res?.data?.data?.data ||
              res?.data?.data ||
              res?.data ||
              []

            console.log("Parsed departments:", deptList)

            if (Array.isArray(deptList)) {
              setDepartments(deptList)
            } else {
              setDepartments([])
            }
          },
          onResponseFailed(error) {
            console.error("Error fetching departments:", error)
            setDepartments([])
          },
          onResponseError() {
            console.error("Error fetching departments")
            setDepartments([])
          }
        }
        getApiCall(GET_DEPARTMENT_LIST(), responseHandler)
      } catch (error) {
        console.error("Exception while fetching departments:", error)
        setDepartments([])
      }
    }
    fetchDepartments()
  }, [])

  // ** Preselect first department when available
  useEffect(() => {
    if (departments.length > 0 && !getValues(formField.department.name)) {
      setValue(formField.department.name, departments[0]._id)
    }
  }, [departments, getValues, setValue])

  return (
    <>
      <Card>
        <CardHeader title={`${saveMode?.display} Career`} />
        <CardContent>
          <Grid container spacing={5}>
            {/* ---- Career Type ---- */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors[formField.type.name])}>
                  Select Career Type
                </InputLabel>
                <Controller
                  name={formField.type.name}
                  control={control}
                  rules={formField.type.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      value={value || ""}
                      onChange={onChange}
                      label="Select Career Type"
                      error={Boolean(errors[formField.type.name])}
                    >
                      {Object.values(CAREER_TYPE).map((eachType) => (
                        <MenuItem key={eachType?.key} value={eachType?.value}>
                          {eachType?.display}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                {errors[formField.type.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors[formField.type.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* ---- Channel ---- */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors[formField.channel.name])}>
                  Select Channel
                </InputLabel>
                <Controller
                  name={formField.channel.name}
                  control={control}
                  rules={formField.channel.rules}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      value={value || ""}
                      onChange={onChange}
                      label="Select Channel"
                      error={Boolean(errors[formField.channel.name])}
                    >
                      {Object.values(FILTERED_LANGUAGE).map((eachItem) => (
                        <MenuItem key={eachItem?.key} value={eachItem?.value}>
                          {eachItem?.display}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                {errors[formField.channel.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors[formField.channel.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* ---- Designation ---- */}
            <Grid item xs={12}>
              <FormControl fullWidth>
                <Controller
                  name={formField.designation.name}
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      value={value || ""}
                      label="Designation"
                      rows={3}
                      multiline
                      onChange={onChange}
                      error={Boolean(errors[formField.designation.name])}
                    />
                  )}
                />
                {errors[formField.designation.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors[formField.designation.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* ---- State ---- */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors[formField.state?.name])}>
                  Select State
                </InputLabel>
                <Controller
                  name={formField.state?.name || "state"}
                  control={control}
                  rules={{ required: "State is required" }}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      label="Select State"
                      value={value || ""}
                      onChange={(e) => {
                        onChange(e.target.value)
                        setValue(formField.city?.name || "city", "")
                      }}
                      error={Boolean(errors[formField.state?.name])}
                    >
                      {Object.values(STATES).map((state) => (
                        <MenuItem key={state} value={state}>
                          {state}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                {errors[formField.state?.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors[formField.state?.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* ---- City ---- */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors[formField.city?.name])}>
                  Select City
                </InputLabel>
                <Controller
                  name={formField.city?.name || "city"}
                  control={control}
                  rules={{ required: "City is required" }}
                  render={({ field: { value, onChange } }) => {
                    const selectedState = watch(formField.state?.name || "state")
                    const cities = selectedState ? CITIES[selectedState] || [] : []

                    return (
                      <Select
                        value={value || ""}
                        onChange={onChange}
                        disabled={!selectedState}
                        error={Boolean(errors[formField.city?.name])}
                        label="Select City"
                      >
                        {cities.map((city) => (
                          <MenuItem key={city} value={city}>
                            {city}
                          </MenuItem>
                        ))}
                      </Select>
                    )
                  }}
                />
                {errors[formField.city?.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors[formField.city?.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* ---- Experience ---- */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <Controller
                  name={formField.experience.name}
                  control={control}
                  rules={formField.experience.rules}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      value={value || ""}
                      label="Experience"
                      placeholder="e.g., 0, 1.5, 1.5-3.5, 0-0.6"
                      onChange={onChange}
                      error={Boolean(errors[formField.experience.name])}
                    />
                  )}
                />
                {errors[formField.experience.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors[formField.experience.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* ---- Number of Open Positions ---- */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <Controller
                  name={formField.required_position.name}
                  control={control}
                  rules={formField.required_position.rules}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      value={value || ""}
                      label="Number of Open Positions"
                      type="number"
                      onChange={onChange}
                      error={Boolean(errors[formField.required_position.name])}
                      inputProps={{ min: 1 }}
                    />
                  )}
                />
                {errors[formField.required_position.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors[formField.required_position.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* ---- Department (Dropdown) ---- */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel error={Boolean(errors[formField.department.name])}>
                  Select Department
                </InputLabel>
                <Controller
                  name={formField.department.name}
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      value={value || ""}
                      onChange={onChange}
                      error={Boolean(errors[formField.department.name])}
                      disabled={loading}
                      label="Select Department"
                    >
                      {departments.length > 0 ? (
                        departments.map((dept) => (
                          <MenuItem key={dept._id} value={dept._id}>
                            {dept.department}
                          </MenuItem>
                        ))
                      ) : (
                        <MenuItem disabled={!loading && departments.length === 0}>
                          No departments found
                        </MenuItem>
                      )}
                    </Select>
                  )}
                />
                {errors[formField.department.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors[formField.department.name].message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* ---- Editors ---- */}
            <Grid item xs={12}>
              <InputLabel
                shrink
                htmlFor="job-description-editor"
                sx={{ mb: 1.5, fontSize: "1.1rem", fontWeight: 500 }}
              >
                Job Description
              </InputLabel>
              <FormControl fullWidth>
                <Controller
                  name={formField.jd.name}
                  control={control}
                  rules={formField.jd.rules}
                  render={({ field: { value, onChange } }) => (
                    <RepublicEditor
                      value={value}
                      placeholder="Job Description"
                      height="30vh"
                      onChange={(data) => onChange(data)}
                      error={Boolean(errors?.[formField.jd.name])}
                    />
                  )}
                />
                {errors?.[formField.jd.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors?.[formField?.jd?.name]?.message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <InputLabel
                shrink
                htmlFor="role-responsibility-editor"
                sx={{ mb: 1.5, fontSize: "1.1rem", fontWeight: 500 }}
              >
                Role & Responsibility
              </InputLabel>
              <FormControl fullWidth>
                <Controller
                  name={formField.role_responsibility.name}
                  control={control}
                  rules={formField.role_responsibility.rules}
                  render={({ field: { value, onChange } }) => (
                    <RepublicEditor
                      value={value}
                      placeholder="Role & Responsibility"
                      height="30vh"
                      onChange={(data) => onChange(data)}
                      error={Boolean(errors?.[formField.role_responsibility.name])}
                    />
                  )}
                />
                {errors?.[formField.role_responsibility.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors?.[formField?.role_responsibility?.name]?.message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <InputLabel
                shrink
                htmlFor="skills-editor"
                sx={{ mb: 1.5, fontSize: "1.1rem", fontWeight: 500 }}
              >
                Skills
              </InputLabel>
              <FormControl fullWidth>
                <Controller
                  name={formField.skills.name}
                  control={control}
                  rules={formField.skills.rules}
                  render={({ field: { value, onChange } }) => (
                    <RepublicEditor
                      value={value}
                      placeholder="Skills"
                      height="30vh"
                      onChange={(data) => onChange(data)}
                      error={Boolean(errors?.[formField.skills.name])}
                    />
                  )}
                />
                {errors?.[formField.skills.name] && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors?.[formField?.skills?.name]?.message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* ---- Job Expiry Date ---- */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <Controller
                  name={formField.expiry_date.name}
                  control={control}
                  rules={formField.expiry_date.rules}
                  render={({ field: { value, onChange } }) => (
                    <TextField
                      type="datetime-local"
                      label="Job Expiry Date"
                      value={formatForDateTimeLocal(value)}
                      onChange={onChange}
                      error={Boolean(errors[formField.expiry_date.name])}
                      InputLabelProps={{
                        shrink: true,
                      }}
                      helperText={errors[formField.expiry_date.name]?.message || "Leave empty for no expiry"}
                    />
                  )}
                />
              </FormControl>
            </Grid>

            {/* ---- Disable Job ---- */}
            <Grid item xs={12} md={6}>
              <FormControl>
                <Controller
                  name={formField.is_disabled.name}
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={value || false}
                          onChange={(e) => onChange(e.target.checked)}
                        />
                      }
                      label="Disable this job posting"
                    />
                  )}
                />
              </FormControl>
            </Grid>

            {/* ---- Require Legal & Privacy Consent ---- */}
            <Grid item xs={12}>
              <FormControl>
                <Controller
                  name={formField.require_consent.name}
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={value || false}
                          onChange={(e) => onChange(e.target.checked)}
                        />
                      }
                      label="Require Legal, Privacy & Policy Consent from applicants"
                    />
                  )}
                />
              </FormControl>
            </Grid>

            {/* ---- Is Deleted ---- */}
            {saveMode?.key === "update" && (
              <Grid item xs={12} md={2}>
                <FormControl fullWidth>
                  <InputLabel id="is-deleted-label">Is Deleted</InputLabel>
                  <Controller
                    name={formField.is_deleted.name}
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <Select
                        labelId="is-deleted-label"
                        id="is-deleted"
                        value={value}
                        onChange={onChange}
                        label="Is Deleted"
                      >
                        <MenuItem key={1} value={true}>
                          Yes
                        </MenuItem>
                        <MenuItem key={2} value={false}>
                          No
                        </MenuItem>
                      </Select>
                    )}
                  />
                </FormControl>
              </Grid>
            )}

            {/* ---- Submit ---- */}
            <Grid item xs={12} md={2}>
              <Button
                fullWidth
                variant="contained"
                color="success"
                onClick={handleSubmit(upsertCareer)}
              >
                {`${saveMode?.display} Career`}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <RepublicSpinner open={loading} />
    </>
  )
}

export default UpsertCareer
