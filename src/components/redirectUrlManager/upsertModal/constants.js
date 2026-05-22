export const formFields = {
    srcUrl: {
        name: 'srcUrl',
        display: 'Src URl',
        rules: { required: 'Src Url is required' }
    },
    targetUrl: {
        name: 'targetUrl',
        display: 'Target Url',
        rules: { required: 'Target Url is required' }
    },
    statusCode: {
        name: 'statusCode',
        display: 'Upload Status Code'
    }
}

export const statusCodeOptions = [
    { value: 300, label: '300 - Multiple Choices' },
    { value: 301, label: '301 - Moved Permanently' },
    { value: 302, label: '302 - Found' },
    { value: 303, label: '303 - See Other' },
    { value: 304, label: '304 - Not Modified' },
    { value: 305, label: '305 - Use Proxy' },
    { value: 306, label: '306 - (Unused)' },
    { value: 307, label: '307 - Temporary Redirect' },
    { value: 308, label: '308 - Permanent Redirect' }
];
