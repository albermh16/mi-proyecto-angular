import 'dotenv/config';

import express, { Express } from 'express';
import configurePipeline from './config_server_express/config_pipeline';

export function createServer(): Express {
    const app = express();
    configurePipeline(app);
    return app;
}

if (require.main === module) {
    const app = createServer();
    app.listen(3000, () => {
        console.log('Servidor express iniciado en el puerto 3000');
    });
}
