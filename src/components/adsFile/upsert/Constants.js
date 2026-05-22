export const formFields = {
    name: {
        name: 'name',
        display: 'File Name',
        rules: {
            required: 'This field is required',
            pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
            },
            maxLength: {
                value: 100,
                message: `Title cannot have more than 100 characters`
            },
        }
    },
    content: {
        name: 'content',
        display: 'Content',
        rules: {
            required: 'Page Content is required'
        }
    }
}