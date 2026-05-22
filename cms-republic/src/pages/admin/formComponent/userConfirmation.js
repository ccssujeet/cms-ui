import { Icon } from '@iconify/react'
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material'
import { permissionsList } from 'src/helper/constant'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'

const UserConfirmation = props => {
  // ** States
  const { user, handleBack, onHandleWithVerificationSubmit } = props

  const upsert = useTranslation(MODULE.userManagement)?.upsert

  const fieldStyle = {
    fontSize: 14,
    marginBottom: 4
  }

  return (
    <Card>
      <CardHeader title={upsert?.step?.two?.preview?.title} />
      <CardContent>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography style={fieldStyle}>
              <strong>{upsert?.firstName} : </strong> {user.firstName}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography style={fieldStyle}>
              <strong>{upsert?.lastName} : </strong> {user.lastName}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography style={fieldStyle}>
              <strong>{upsert?.email} : </strong> {user.email}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography style={fieldStyle}>
              <strong>{upsert?.bio} : </strong> {user.description}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography style={fieldStyle}>
              <strong>{upsert?.role} : </strong> {user.accessType}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography style={fieldStyle}>
              <strong>{upsert?.status} : </strong> {user.status}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography style={fieldStyle}>
              <strong>{''}</strong>
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>{upsert?.step?.two?.preview?.column?.resource}</TableCell>
                    <TableCell>{upsert?.step?.two?.preview?.column?.access}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Object.values(permissionsList).map((eachPermission, index) => {

                    const resource = user.permissions?.some(permission => permission?.resource === eachPermission?.key) ? eachPermission : ''

                    return (
                      <TableRow key={index}>
                        <TableCell style={{ fontWeight: 700 }}>{eachPermission?.display || 'Module name not found'}</TableCell>
                        <TableCell>{resource?.key ?
                          <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'green' }}>
                            <Icon style={{ fontSize: 18 }} icon={'flat-color-icons:ok'} />Granted
                          </div>
                          :
                          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontWeight: 700, color: 'red' }}>

                            <Icon style={{ fontSize: 18 }} color='red' icon={'mdi:denied'} />Denied
                          </div>
                        }</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>

          <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button onClick={handleBack} size='large' variant='outlined' color='secondary'>
              {upsert?.action?.back}
            </Button>
            <Button onClick={onHandleWithVerificationSubmit} size='large' type='submit' variant='contained'>
              {upsert?.action?.save}
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default UserConfirmation
