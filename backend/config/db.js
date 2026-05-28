import dns from "node:dns";
import mongoose from "mongoose";

const configureDnsResolvers = () => {
  const servers = (process.env.DNS_SERVERS || "8.8.8.8,8.8.4.4,1.1.1.1")
    .split(",")
    .map((server) => server.trim())
    .filter(Boolean);

  if (servers.length) {
    dns.setServers(servers);
    dns.setDefaultResultOrder("ipv4first");
    console.log(`DNS resolvers set for MongoDB lookup: ${servers.join(", ")}`);
  }
};

export const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error(
      "MONGO_URI is missing. Create backend/.env and add your MongoDB Atlas connection string, for example: MONGO_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/pinterest-project?retryWrites=true&w=majority"
    );
  }

  configureDnsResolvers();
  mongoose.set("strictQuery", true);

  try {
    const connection = await mongoose.connect(process.env.MONGO_URI, {
      family: 4,
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
      socketTimeoutMS: 45000,
    });

    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    const isDnsError =
      error.code === "ENOTFOUND" ||
      error.code === "ECONNREFUSED" ||
      error.code === "ETIMEOUT" ||
      error.code === "ESERVFAIL" ||
      error.message?.toLowerCase().includes("querysrv") ||
      error.message?.toLowerCase().includes("srv");

    if (isDnsError) {
      error.message = `${error.message}\n\nMongoDB Atlas DNS lookup failed. This is usually fixed at the Windows/network level by using reliable DNS servers such as Google DNS 8.8.8.8 and 8.8.4.4, then restarting the terminal. App code cannot change your system DNS, but this connection now forces IPv4 and uses clearer timeouts.`;
    }

    throw error;
  }
};
