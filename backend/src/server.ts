import mongoose from 'mongoose';
import { app } from './app.js';
import { seedAdmin } from './utils/seed.js';

const PORT = process.env.PORT || 8000;

mongoose.connect(process.env.MONGO_URI as string)
    .then(async () => {
        console.log('Connected to MongoDB');
        await seedAdmin();
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.error('DB Connection Error:', err));