import { Request, Response } from 'express';
import { AuthService } from '@/services/auth.service';

interface AppErrorLike {
  statusCode?: number;
  message: string;
}

export class AuthController {
  static login = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        res.status(400).json({ success: false, message: 'Email and password required' });
        return;
      }
      const result = await AuthService.login(email, password);
      res.json({ success: true, data: result });
    } catch (error) {
      const err = error as AppErrorLike;
      res.status(err.statusCode || 500).json({ success: false, message: err.message });
    }
  };
}
