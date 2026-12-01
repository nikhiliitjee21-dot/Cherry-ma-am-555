import React, { useState, useEffect, useCallback } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "./lib/firebase";
import { isAdminEmail } from "./utils/adminConfig";
import { StandaloneAdminGate } from "./features/admin/StandaloneAdminGate";
import { AdminDashboard } from "./features/admin/core/AdminDashboard";
import { AppToastsContainer } from "./components/layout/AppToastsContainer";
import { useAppToasts } from "./hooks/app/useAppToasts";

const STUDENT_APP_URL = (import.meta.env.VITE_STUDENT_URL || "http://localhost:5173").replace(/\/+$/, "");

function readLocalAdminUser() {
  try {
    const raw = localStorage.getItem("local_admin_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const { toasts, addToast } = useAppToasts();
  const [user, setUser] = useState<any>(() => auth.currentUser || readLocalAdminUser());

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
      } else {
        setUser(readLocalAdminUser());
      }
    });
    return () => unsub();
  }, []);

  const handleGoogleSignIn = useCallback(async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (isAdminEmail(result.user.email)) {
        setUser(result.user);
        addToast("Signed in to Admin Portal successfully!", "success");
      } else {
        setUser(result.user);
        addToast("This Google account is not whitelisted as an Admin.", "error");
      }
    } catch (err: any) {
      addToast(err?.message || "Google sign-in failed.", "error");
    }
  }, [addToast]);

  const handleDevAdminLogin = useCallback(() => {
    const devAdmin = {
      uid: "local_dev_admin_master",
      displayName: "Master Admin",
      email: "admin@cherryai.com",
      emailVerified: true,
      isAnonymous: false,
    };
    try {
      localStorage.setItem("local_admin_user", JSON.stringify(devAdmin));
    } catch (_) {}
    setUser(devAdmin);
    addToast("Logged in as Master Admin (admin@cherryai.com)", "success");
  }, [addToast]);

  const handleSignOut = useCallback(async () => {
    try {
      localStorage.removeItem("local_admin_user");
    } catch (_) {}
    try {
      await signOut(auth);
    } catch (_) {}
    setUser(null);
    addToast("Signed out from Admin Portal.", "info");
  }, [addToast]);

  const handleSwitchToStudentView = useCallback(
    (preset?: { grade?: string; subject?: string; board?: string; mediumOfLearning?: string; name?: string }) => {
      const params = new URLSearchParams();
      if (preset?.name) params.set("previewName", preset.name);
      if (preset?.grade) params.set("grade", preset.grade);
      if (preset?.subject) params.set("subject", preset.subject);
      if (preset?.board) params.set("board", preset.board);
      const targetUrl = params.toString() ? `${STUDENT_APP_URL}/?${params.toString()}` : STUDENT_APP_URL;
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      addToast("Opened Student App in a new tab.", "info");
    },
    [addToast]
  );

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 font-sans antialiased">
      <StandaloneAdminGate
        user={user}
        onGoogleSignIn={handleGoogleSignIn}
        onSignOut={handleSignOut}
        onDevAdminLogin={handleDevAdminLogin}
        onSwitchToStudentView={() => handleSwitchToStudentView()}
      >
        <AdminDashboard
          currentUser={user}
          onBack={() => handleSwitchToStudentView()}
          onSignOut={handleSignOut}
          onSwitchToStudentView={handleSwitchToStudentView}
          onToast={addToast}
        />
      </StandaloneAdminGate>

      <AppToastsContainer
        toasts={toasts}
        currentScreen="admin"
        showBrandSplash={false}
        showIntroWalkthrough={false}
        showEnrollmentScreen={false}
      />
    </div>
  );
}
