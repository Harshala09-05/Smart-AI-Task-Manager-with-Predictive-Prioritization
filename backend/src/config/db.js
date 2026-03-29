import mongoose from 'mongoose'

export async function connectDb() {
  const uri = process.env.MONGO_URI
  if (!uri) {
    throw new Error(
      'MONGO_URI is missing. In the backend folder, copy .env.example to .env and set MONGO_URI.',
    )
  }

  mongoose.set('strictQuery', true)

  const opts = {}
  if (process.env.MONGO_DB_NAME) {
    opts.dbName = process.env.MONGO_DB_NAME
  }

  await mongoose.connect(uri, opts)
  const db = mongoose.connection.db.databaseName
  console.log(`MongoDB connected (database: ${db})`)
}
