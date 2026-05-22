export const formFields = {
    title: {
        name: 'title',
        rules: {
            required: 'This field is required',
            maxLength: {
                value: 100,
                message: `Title cannot have more than 100 characters`
            },
        }
    },
    slug: {
        name: 'slug',
        rules: {
            required: 'This field is required',
            pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
            },
            maxLength: {
                value: 100,
                message: `Slug cannot have more than 100 characters`
            },
        }
    },
    enable: {
        name: 'enable',
        rules: { required: false }
    },

    description: {
        name: 'description',
        rules: {
            required: 'Page Content is required',
            minLength: {
                value: 120,
                message: `Page content must have at least 120 characters`
            },
        }
    }
}