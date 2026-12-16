import 'multer'

import { AuthUser } from "./users.types";

declare global{
    namespace Express{
        interface Request{
            user?: AuthUser
        }
    }
}