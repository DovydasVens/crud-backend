import React from "react";
import { Button } from "@/components/ui/button";

export function AdminPage({ user, onLogout }: { user: any; onLogout?: () => void }) {
  if (!user?.is_admin) {
    return (
      <div className="max-w-md mx-auto p-4">
        <h2 className="text-2xl font-semibold">Administratoriu vieta</h2>
        <p className="text-destructive">Šis turinys pasiekiamas tik administratoriams.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-2xl font-semibold">Administratoriu vieta</h2>
      <p className="mt-2">Sveiki administratoriau <strong>{user?.username}</strong>.</p>
      <p></p>
      <div className="mt-4">
        <Button variant="destructive" onClick={() => onLogout && onLogout()}>
          Logout
        </Button>
      </div>
    </div>
  );
}

export default AdminPage;
