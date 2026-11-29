import express from 'express';
import multer from 'multer';
import path from 'path';
import { checkPermissions } from './middleware.js';
import * as noteService from './service.js';

const router = express.Router();
const start = Date.now();
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/') // Folder to store files
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
    }
});
const upload = multer({ storage: storage }).single('noteFile');

const handleUpload = (req, res, next) => {
    upload(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            return res.status(400).json({ error: "Use key 'noteFile'" });
        }
        next();
    });
};

router.post('/upload', handleUpload, async (req, res) => {
    const user = await checkPermissions(req, res, ['admin', 'student']);
    if (!user || res.headersSent) return;

    try {
        if (!req.file) return res.status(400).json({ message: "No file" });

        const noteData = {
            lectureID: parseInt(req.body.lectureId) || 1,
            authorID: Number(user.id),
            fileName: req.file.originalname,
            fileUrl: "/download/" + req.file.filename, // This path is now handled by the new route below
            subject: req.body.subject || "General",
            uploadTime: Math.floor(Date.now() / 1000)
        };

        if (!noteData.authorID) {
            return res.status(400).json({ error: "AuthorID is invalid" });
        }

        await noteService.saveNoteMetadata(noteData);
        await noteService.notifySubscriptions(noteData);

        res.status(200).json({ message: "Upload success" });
    } catch (err) {
        console.error("Upload error:", err); // Log the full error for debugging
        res.status(400).json({
            error: "Database save failed",
            details: err.response?.data || err.message
        });
    }
});

router.get('/download/:filename', async (req, res) => {
    const filename = req.params.filename;
    // Construct the full path to the file in the 'uploads' directory
    const filePath = path.join(process.cwd(), 'uploads', filename);

    res.download(filePath, (err) => {
        if (err) {
            // Check if headers have already been sent before sending another response
            if (!res.headersSent) {
                if (err.code === 'ENOENT') { // File not found error
                    return res.status(404).send('File not found.');
                }
                console.error(`Error downloading file ${filename}:`, err);
                return res.status(500).send('Could not download file.');
            }
        }
    });
});


router.get('/notes', async (req, res) => {
    try {
        const notes = await noteService.getAllNotes();
        res.status(200).json(notes);
    } catch (err) {
        console.error("Fetch notes error:", err); // Log the full error
        res.status(500).json({ error: "Fetch failed" });
    }
});

router.get('/health', async (req, res) => {
    const uptime = Date.now() - start;
    try {
        return res.status(200).send({message:'notes is healthy.', uptime: uptime});
    } catch (error) {
        console.error('notes health check failed:', error);
        return res.status(500).send('notes is unhealthy');
    }
});
export default router;
