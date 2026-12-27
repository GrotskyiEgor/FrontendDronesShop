import { useForm } from "react-hook-form";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useRegisterMutation } from "../api/authApi";

type RegisterValues = {
  firstName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    getValues,
    formState: { errors },
  } = useForm<RegisterValues>({ mode: "onChange" });

  const [registerUser, { isLoading, isSuccess }] =
    useRegisterMutation();

  async function onSubmit(data: RegisterValues) {
    try {
      await registerUser(data).unwrap();
      reset();
    } catch (error) {
      const apiError = error as FetchBaseQueryError;
      let message = "Не вдалося зареєструватися";

      if (apiError.status === 409) {
        message = "Користувач із таким email вже існує";
      } else if (apiError.status === "FETCH_ERROR" ||
                 apiError.status === "TIMEOUT_ERROR") {
        message = "Не вдалося з'єднатися із сервером";
      } else if (typeof apiError.status === "number" &&
                 apiError.status >= 500) {
        message = "Помилка сервера. Спробуйте пізніше";
      }

      setError("root", { message });
    }
  }

  return (
    <form className="register-form" noValidate
      onSubmit={handleSubmit(onSubmit)}>
      <h2>Реєстрація</h2>
      <input type="text" placeholder="Ім'я"
        {...register("firstName", {
          required: "Введіть ім'я",
          maxLength: {
            value: 100, message: "Максимум 100 символів",
          },
        })}
      />
      {errors.firstName && (
        <p className="form-error">{errors.firstName.message}</p>
      )}
      <input type="email" placeholder="Email"
        {...register("email", {
          required: "Введіть email",
          maxLength: {
            value: 254, message: "Email занадто довгий",
          },
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: "Некоректний формат email",
          },
        })}
      />
      {errors.email && (
        <p className="form-error">{errors.email.message}</p>
      )}
      <input type="password" placeholder="Пароль"
        {...register("password", {
          required: "Введіть пароль",
          minLength: {
            value: 8, message: "Мінімум 8 символів",
          },
          maxLength: {
            value: 128, message: "Максимум 128 символів",
          },
        })}
      />
      {errors.password && (
        <p className="form-error">{errors.password.message}</p>
      )}
      <input type="password" placeholder="Підтвердження пароля"
        {...register("confirmPassword", {
          required: "Введіть підтвердження пароля",
          minLength: {
            value: 8, message: "Мінімум 8 символів",
          },
          maxLength: {
            value: 128, message: "Максимум 128 символів",
          },
          validate: (value) =>
            value === getValues("password") || "Паролі не збігаються",
        })}
      />
      {errors.confirmPassword && (
        <p className="form-error">{errors.confirmPassword.message}</p>
      )}
      {errors.root && (
        <p className="form-error">{errors.root.message}</p>
      )}
      {isSuccess && (
        <p>Реєстрацію завершено. Тепер можна увійти.</p>
      )}
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Реєстрація..." : "Зареєструватися"}
      </button>
    </form>
  );
}
