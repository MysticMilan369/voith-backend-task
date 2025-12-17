import { Router } from 'express';
import { CarController } from '@/controllers/car.controller';
import { authenticate } from '@/middleware/auth.middleware';
import multer from 'multer';

const router: Router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(authenticate);

router.get('/', CarController.getAll);
router.get('/:id', CarController.getById);
router.post('/', CarController.create);
router.put('/:id', CarController.update);
router.delete('/:id', CarController.delete);
router.post('/upload-csv', upload.single('file'), CarController.uploadCsv);

export { router as carRoutes };
