import { useEffect, useState } from "react";
import Api from "../config/api";
interface User {
  _id: string;
  fullName: string;
  address: string;
  contact: string;
  email: string;
}
const Dashboard = () => {
  const [user, setUser] = useState<User[]>([]);
  const getData = async () => {
    try {
      const response = await Api.get("/api/user/view");
      console.log(response);
      setUser(response.data.data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.log(err.message);
      }
    }
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <h1>this is view page </h1>
      {user.map((item) => {
        return (
          <div>
            <h1>{item.email}</h1>
            <h2>{item.fullName}</h2>
            <p>{item.contact}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Dashboard;
