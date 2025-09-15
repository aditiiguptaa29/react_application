import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlices";
import { LogOut, CheckCircle2, ListTodo } from "lucide-react";
import { Button } from "./ui/Button";
import { Card, CardContent } from "./ui/Card";


const Dashboard = () => {
  const dispatch = useDispatch();
  const { username } = useSelector((state) => state.auth);

  
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <ListTodo /> Welcome, {username}
        </h1>
        <Button variant="destructive" onClick={() => dispatch(logout())}>
          <LogOut size={18} /> Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-6 text-center">
            <CheckCircle2 className="mx-auto text-green-500" size={40} />
            <h2 className="text-xl font-semibold mt-4">Completed Tasks</h2>
            <p className="text-gray-600">5 tasks done 🎉</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-lg">
          <CardContent className="p-6 text-center">
            <ListTodo className="mx-auto text-blue-500" size={40} />
            <h2 className="text-xl font-semibold mt-4">Pending Tasks</h2>
            <p className="text-gray-600">3 tasks left ⏳</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
