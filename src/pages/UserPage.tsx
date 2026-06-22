import React from "react";
import { Button } from "@/components/ui/button";

export function UserPage({ user, onLogout }: { user: any; onLogout?: () => void }) {
  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-2xl font-semibold">Vartotoju vieta</h2>
      <p className="mt-2">Sveiki, <strong>{user?.username ?? "user"}</strong>!</p>
      <p>Paštas: {user?.email}</p>
      <p>Ar esate administratorius: {user?.is_admin ? "Taip" : "Ne"}</p>
      <div className="mt-4">
        <Button variant="outline" onClick={() => onLogout && onLogout()}>
          Atsijungti
        </Button>
      </div>
    </div>
  );
}

export default UserPage;
