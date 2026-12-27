import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useVerifyEmailMutation } from "../api/authApi";

export function ConfirmPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  const [confirmUser, { isLoading }] = useVerifyEmailMutation();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isRequested = useRef(false);

  useEffect(() => {
  console.log("1. ConfirmPage смонтирован, token:", token);
  if (!token) {
    setErrorMessage("Токен підтвердження відсутній у посиланні.");
    return;
  }

  if (isRequested.current) return;
  isRequested.current = true;

  async function verify() {
    try {
      console.log("2. Отправка запроса...");
      await confirmUser({ token: token! }).unwrap();
      console.log("3. Успех! Редирект...");
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Ошибка подтверждения:", error);
        const apiError = error as FetchBaseQueryError;
        console.log(apiError)
        let message = "Не вдалося підтвердити пошту. Спробуйте ще раз.";

        if (apiError.status === 400 || apiError.status === 401) {
          message = "Недійсний або застарілий токен підтвердження.";
        }
        setErrorMessage(message);
      }
    }

    verify();
  }, [token, confirmUser, navigate]);

  return (
    <div>
      {isLoading && <p>Підтвердження електронної пошти...</p>}
      {errorMessage && <p>{errorMessage}</p>}
    </div>
  );
}
