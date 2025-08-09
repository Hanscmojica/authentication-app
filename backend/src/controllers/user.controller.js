import { ApiResponse } from '../utils/ApiResponse.js';
import { userService } from '../services/user.service.js';

class UserController {
    constructor(userSvc) {
        this.userService = userSvc;
        this.getActivity = this.getActivity.bind(this);
    }
    
    // Wrapper para manejar errores async
    _asyncHandler(fn) {
        return (req, res, next) => {
            Promise.resolve(fn(req, res, next)).catch(next);
        };
    }

    getActivity(req, res) {
        // El ID del usuario viene del token verificado por el middleware 'protect'
        const userId = req.user.sub;
        const activity = this.userService.getActivity(userId);
        res.status(200).json(new ApiResponse(200, activity, "Actividad obtenida exitosamente."));
    }
}

const userController = new UserController(userService);
export const userControllerAsync = {
    getActivity: userController._asyncHandler(userController.getActivity),
};