export const formField = {
    type: {
        name: 'type',
        rules: {
            required: 'Type is required'
        }
    },
    channel: {
        name: 'channel',
        rules: {
            required: 'Channel is required'
        }
    },
    designation: {
        name: 'designation',
        rules: {
            required: 'Designation is required'
        }
    },
    location: {
        name: 'location',
        rules: {
            required: 'Location is required'
        }
    },
    state: {
        name: 'state',
        rules: {
            required: 'State is required'
        }
    },
    city: {
        name: 'city',
        rules: {
            required: 'City is required'
        }
    },
    experience: {
        name: 'experience',
        rules: {
            required: 'Experience is required',
            validate: {
                isValidFormat: (value) => {
                    // Allow single number (e.g., 0, 1.5) or min-max format (e.g., 2-5, 1.5-3.5, 0-0.6)
                    if (/^\d+(\.\d+)?$/.test(value)) {
                        // Single number format - always valid
                        return true
                    }
                    
                    if (/^\d+(\.\d+)?-\d+(\.\d+)?$/.test(value)) {
                        const [min, max] = value.split('-').map(Number)

                        if (min >= 0 && max >= 0 && min <= max) {
                            return true
                        }

                        return 'Minimum experience must be less than or equal to maximum experience'
                    }

                    return 'Please enter experience in min-max format (e.g., 0, 1.5, 1.5-3.5, 0-0.6)'
                }
            }
        }
    },
    department: {
        name: 'department',
        rules: {
            required: 'Department is required'
        }
    },
    jd: {
        name: 'jd',
        rules: {
            required: 'Job description is required'
        }
    },
    role_responsibility: {
        name: 'role_responsibility',
        rules: {
            required: 'Role responsibility is required'
        }
    },
    skills: {
        name: 'skills',
    },
    is_deleted: {
        name: 'is_deleted',
    },
    required_position: {
        name: 'required_position',
        rules: {
            required: 'Number of open positions is required',
            min: { value: 1, message: 'Must have at least 1 open position' }
        }
    },
    require_consent: {
        name: 'require_consent',
        rules: {}
    },
    expiry_date: {
        name: 'expiry_date',
        rules: {
            required: 'Expiry date is required',
        }
    },
    is_disabled: {
        name: 'is_disabled',
        rules: {}
    }
}