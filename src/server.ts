import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './docs/swagger';

dotenv.config();

const app = express();

// middleware pipeline
app.use(cors());
app.use(express.json());

// swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @openapi
 * /health:
 *   get:
 *     tags: [Health]
 *     summary: Health check
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 */
app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
});

/**
 * @openapi
 * /echo:
 *   post:
 *     summary: Echo request body
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: true
 *     responses:
 *       200:
 *         description: Echoed payload
 */
app.post('/echo', (req: Request, res: Response) => {
    res.status(200).json(req.body);
});

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
    console.log(`Server running: http://localhost:${port}`);
    console.log(`Swagger UI:     http://localhost:${port}/api-docs`);
});