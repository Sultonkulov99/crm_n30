import { OnModuleInit } from "@nestjs/common";
import Redis from "ioredis"

export class RedisService implements OnModuleInit{
    private client : any
    onModuleInit() {
        this.client = new Redis({
            host : "localhost"
        })
    }

    async set(key: string, value: number){
        await this.client.set(key,value,"EX",120)
    }

    async get(key : string){
        return this.client.get(key)
    }

    async del(key : string){
        await this.client.del(key)
    }
}