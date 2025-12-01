import 'dotenv/config'
import * as joi from 'joi'

interface EnvInterface {
    PORT: number;

    JWT_SECRET: string;
}

const envsSchema = joi.object({
    PORT: joi.number().required(),

    JWT_SECRET: joi.string().required()
})
    .unknown(true);

const { error, value } = envsSchema.validate(process.env);

if (error) {
    throw new Error(`Config validation error: ${error.message}`);
}

const envVars: EnvInterface = value;

export const envs = {
    port: envVars.PORT,
    
    jwtSecret: envVars.JWT_SECRET,
}