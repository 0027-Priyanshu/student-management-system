import { User } from '../models/User.js';
import bcrypt from 'bcrypt';

export const seedAdmin = async () => {
    const exists = await User.findOne({ email: 'admin@gmail.com' });
    if (!exists) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await User.create({ name: 'Admin', email: 'admin@gmail.com', password: hashedPassword, role: 'Admin' });
        console.log('Admin seeded');
    }
};