import { Route, Routes } from "react-router";
import { MainLayout } from "../layouts/MainLayout";
import { LoginPage } from "../../pages/login/LoginPage";
import { RegisterPage } from "../../pages/register/RegisterPage";
import { NotFoundPage } from "../../pages/notFound/NotFound";
import { ConfirmPage } from "../../features/auth/ui/ConrimForm";


export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<LoginPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="verify-email" element={<ConfirmPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}