import { setHours, setMinutes } from 'date-fns'

export const CURRENT_DATETIME = setHours(setMinutes(new Date(), new Date().getMinutes()), new Date().getHours())

// Show timings
export const MIN_9PM = setHours(setMinutes(new Date(), 0), 21)

export const MAX_11PM = setHours(setMinutes(new Date(), 0), 23)

export const SHOW_TIME_INTERVAL = 30

export const CUSTOM_DATETIME = date =>
  setHours(setMinutes(new Date(date), new Date(date).getMinutes()), new Date(date).getHours())

export const EOD_DATETIME = setHours(setMinutes(new Date(), 59), 23)

export const SOD_DATETIME = setHours(setMinutes(new Date(), 0), 0)

export const DATETIME_FORMAT = 'dd/MM/yyyy h:mm aa'

export const DATE_FORMAT = 'dd/MM/yyyy'

export const TIME_FORMAT = 'HH:mm'

export const TIME_INTERVALS = 10

export const currentDateIsEqualToSelectedDate = date => {
  return (
    new Date(date).getDate() === new Date().getDate() &&
    new Date(date).getMonth() === new Date().getMonth() &&
    new Date(date).getFullYear() === new Date().getFullYear()
  )
}

export const isFutureDateSelected = selectedDate => {
  if (selectedDate) {
    return selectedDate?.getTime() > new Date().getTime()
  }

  return false
}

export const getMinDatetime = value => (currentDateIsEqualToSelectedDate(value) ? CURRENT_DATETIME : SOD_DATETIME)

export const getCurrentTime = () => new Date().getTime()

export const compareTwoDates = (date1, date2) => {
  return (
    new Date(date1).getDate() === new Date(date2).getDate() &&
    new Date(date1).getMonth() === new Date(date2).getMonth() &&
    new Date(date1).getFullYear() === new Date(date2).getFullYear()
  )
}

export const compareDateTime = (date1, date2) => {
  if (date1 && date2) {
    return date1?.replace(/\.\d+/, '') === date2?.replace(/\.\d+/, '')
  }

  return false
}

export const getFormatedDate = date => {
  var d = new Date(date),
    month = '' + (d.getMonth() + 1),
    day = '' + d.getDate(),
    year = d.getFullYear(),
    hours = '' + d.getHours(),
    minutes = '' + d.getMinutes(),
    seconds = '' + d.getSeconds()

  if (month.length < 2) {
    month = '0' + month
  }
  if (day.length < 2) {
    day = '0' + day
  }
  if (hours.length < 2) {
    hours = '0' + hours
  }
  if (minutes.length < 2) {
    minutes = '0' + minutes
  }
  if (seconds.length < 2) {
    seconds = '0' + seconds
  }

  const invalidDate = [day, month, year, hours, minutes, seconds].some(eachItem => isNaN(eachItem))

  return invalidDate ? 'Date not found' : `${[day, month, year].join('-')} at ${[hours, minutes, seconds].join(':')}`
}
