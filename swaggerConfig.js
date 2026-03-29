const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'MediSync AI Healthcare API',
      version: '1.0.0',
      description: 'Real-time Healthcare Assistant API Standards',
    },
    servers: [{ url: 'http://localhost:5000' }],
    // 1. GLOBAL SECURITY DEFINITION (The "Lock" Button)
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    paths: {
      '/api/v1/consultation/ask': {
        post: {
          summary: 'AI Doctor Consultation',
          tags: ['Consultation'],
          // 2. APPLY SECURITY TO THIS SPECIFIC ROUTE
          security: [{ bearerAuth: [] }], 
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    patientId: { type: 'string', example: 'PAT-2026-001' },
                    text: { type: 'string', example: 'I have a headache' }
                  }
                }
              }
            }
          },
          responses: {
            200: { description: 'Success' },
            401: { description: 'Unauthorized' }
          }
        }
      }
    }
  },
  apis: [], 
};

const specs = swaggerJsdoc(options);
module.exports = specs;