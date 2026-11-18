import mongoose from "mongoose";

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // guarda a conexão fora do módulo para sobreviver ao hot reload.
  var mongooseCache: MongooseCache | undefined;
}

const cache = globalThis.mongooseCache ?? { connection: null, promise: null };
globalThis.mongooseCache = cache;

export async function connectToDatabase() {
  // reutiliza a conexão pronta ou a promessa que já está sendo aberta.
  if (cache.connection) return cache.connection;

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error("Defina MONGODB_URI no arquivo .env.local.");

  if (!cache.promise) {
    // se a conexão falhar, limpa a promessa para permitir uma nova tentativa.
    cache.promise = mongoose.connect(mongoUri).catch((error: unknown) => {
      cache.promise = null;
      throw error;
    });
  }

  cache.connection = await cache.promise;
  return cache.connection;
}
