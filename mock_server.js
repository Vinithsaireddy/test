const express = require('express');
const multer = require('multer');
const cors = require('cors');

const app = express();
app.use(cors());

// We use memoryStorage for the fake server so it doesn't clutter your disk
const storage = multer.memoryStorage();
const upload = multer({ storage: storage }).any();

app.post('/fake-client-destination', (req, res) => {
    upload(req, res, (err) => {
        if (err) return res.status(500).json({ error: "Mock Upload Failed" });

        console.log("\n--- 🛑 [MOCK SERVER RECEIVED DATA] ---");
        
        // 1. Check the non-file fields
        console.log("FIELDS RECEIVED:");
        console.log(req.body); 

        // 2. Check the files
        console.log("\nFILES RECEIVED:");
        req.files.forEach((file, index) => {
            console.log(`File ${index + 1}: ${file.originalname} (${file.mimetype}) - ${file.size} bytes`);
        });

        // 3. Verify the Metadata parsing
        try {
            const metadata = JSON.parse(req.body.metadata);
            console.log("\nMETADATA VERIFICATION (PASSED):");
            console.log(`Targeting Radius: ${metadata.targeting.radiusInMeters}m`);
        } catch (e) {
            console.log("\nMETADATA VERIFICATION (FAILED): Invalid JSON");
        }

        console.log("--------------------------------------\n");

        res.status(200).json({
            status: "Fake Server Received",
            received_at: new Date().toISOString(),
            total_files: req.files.length
        });
    });
});

app.listen(4000, () => {
    console.log("🛠️  Fake Client Server running on http://localhost:4000");
});