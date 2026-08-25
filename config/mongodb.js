const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("DB is connected");
    });

    await mongoose.connect(process.env.MONGODB_URI, {
      family: 4, // prefer IPv4
    });
  } catch (error) {
    console.error("DB connection failed:", error.message);
  }
};

export default connectDB;
