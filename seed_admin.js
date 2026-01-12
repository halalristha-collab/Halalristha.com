
import Database from 'better-sqlite3';

const db = new Database('halalristha.db', { verbose: console.log });

try {
    // Check if admin exists
    const admin = db.prepare("SELECT * FROM users WHERE email = 'admin@example.com'").get();

    if (!admin) {
        console.log('Creating admin user...');
        db.prepare(`
      INSERT INTO users (fullName, email, password, role, plan, phone, details_json, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
    `).run('System Admin', 'admin@example.com', 'admin123', 'admin', 'Premium', '0000000000', '{}');
        console.log('Admin user created: admin@example.com / admin123');
    } else {
        // Update password just in case
        db.prepare("UPDATE users SET password = ? WHERE email = 'admin@example.com'").run('admin123');
        console.log('Admin user updated: admin@example.com / admin123');
    }

} catch (error) {
    console.error('Error seeding DB:', error);
} finally {
    db.close();
}
