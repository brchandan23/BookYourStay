if (process.env.NODE_ENV !== "production") {
    require("dotenv").config({ path: "../.env" });
}

const mongoose = require("mongoose");
const User = require("../models/user");

const dbUrl = process.env.ATLASDB_URL;

async function main() {
    await mongoose.connect(dbUrl);
}

main()
    .then(() => {
        console.log("Connected to DB");
        seedAdmin();
    })
    .catch((err) => {
        console.log(err);
    });

const seedAdmin = async () => {
    try {
        // Check if any admin exists
        const adminExists = await User.findOne({ role: "admin" });

        if (adminExists) {
            console.log("Admin already exists. Skipping seed.");
            process.exit(0);
        }

        // Create Super Admin
        // NOTE: In a real production env, these should be in .env
        // For this task, I'll use default strong credentials or check .env
        const adminEmail = process.env.ADMIN_EMAIL || "admin@bookyourstay.com";
        const adminUsername = process.env.ADMIN_USERNAME || "superadmin";
        const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345"; // Fallback strong password

        const newAdmin = new User({
            email: adminEmail,
            username: adminUsername,
            fName: "Super",
            lName: "Admin",
            role: "admin",
            status: "active",
            createdByAdmin: true,
            image: {
                url: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2600&q=80",
                filename: "admin_avatar"
            }
        });

        // Use passport-local-mongoose's register method to handle hashing
        await User.register(newAdmin, adminPassword);

        console.log("Genesis Admin created successfully!");
        console.log(`Username: ${adminUsername}`);
        // Do not log password in production logs

        process.exit(0);
    } catch (err) {
        console.error("Error seeding admin:", err);
        process.exit(1);
    }
};
