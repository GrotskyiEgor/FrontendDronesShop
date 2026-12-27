import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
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
    if (!token) {
      setErrorMessage("Токен підтвердження відсутній у посиланні.");
      return;
    }

    if (isRequested.current) return;
    isRequested.current = true;

    async function verify() {
      try {
        await confirmUser({ token: token! }).unwrap();
        navigate("/", { replace: true });
      } catch (error) {
        const apiError = error as FetchBaseQueryError;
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
