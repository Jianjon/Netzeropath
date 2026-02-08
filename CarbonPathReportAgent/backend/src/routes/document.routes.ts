import { Router } from 'express';
import multer from 'multer';
import { DocumentController } from '../controllers/DocumentController';

const router = Router();
const documentController = new DocumentController();

// Configure multer for file upload (memory storage)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed'));
        }
    }
});

// Routes
router.post('/upload', upload.single('file'), documentController.uploadDocument);
router.post('/search', documentController.searchDocuments);
router.post('/query', documentController.queryRAG);
router.delete('/:documentId', documentController.deleteDocument);

export default router;
