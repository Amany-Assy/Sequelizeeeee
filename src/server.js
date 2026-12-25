
import app from './main.js';
import sequelize from './DB/connection.db.js';
import './DB/models/index.js';

const PORT = 3000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Database connected successfully');

        await sequelize.sync();
        console.log('Tables created successfully');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log(error);
    }
}

startServer();