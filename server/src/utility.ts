import { createHash, timingSafeEqual } from "crypto";

export function hashToken(token: string) {
   return createHash('sha256').update(token).digest('hex')
}

export function compareTokenHash(token: string, hash: string) {
    const incoming = Buffer.from(hashToken(token))
    const stored = Buffer.from(hash)

    if(incoming.length !== stored.length){
        return false
    }

    return timingSafeEqual(incoming, stored)

}