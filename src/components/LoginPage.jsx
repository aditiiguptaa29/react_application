import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../store/slices/authSlices";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogIn } from "lucide-react";

const LoginPage = () => {
  const dispatch = useDispatch();
  const [username, setUsername] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      dispatch(login({ username }));
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <Card className="w-[350px] shadow-xl rounded-2xl">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold text-center mb-6">Task Manager</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Button type="submit" className="w-full flex items-center gap-2">
              <LogIn size={18} /> Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
