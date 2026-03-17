import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJSDoc({
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Node Practice',
            version: '1.0.0'
        }
    },
    apis: ['src/**/*.ts'],
    tags: [
        { name: 'Health', description: 'Health checks' },
        { name: 'Auth', description: 'Authentication APIs' }
    ]

});