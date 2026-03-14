
import { useEffect } from "react";
import { socket } from "../services/socket";

function Dashboard() {

  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Connected to server:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Disconnected from server");
    });

    socket.on("connect_error", (err) => {
      console.error("Connection error:", err.message);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");
      socket.disconnect();
    };

  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Socket.io connection test</p>
    </div>
  );
}

export default Dashboard;
