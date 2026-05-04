import app from './app';
import {testDB} from './config/db';
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await testDB();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();