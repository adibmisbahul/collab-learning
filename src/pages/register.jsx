import { useState } from "react";
import { Link } from "react-router-dom";
import "./register.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

const INITIAL_FORM = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  agree: false,
};

function validateForm(values) {
  const next = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();

  if (!trimmedName) {
    next.fullName = "Isi nama lengkap Anda.";
  } else if (trimmedName.length < 2) {
    next.fullName = "Nama lengkap minimal 2 karakter.";
  }

  if (!trimmedEmail) {
    next.email = "Isi alamat email Anda.";
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    next.email = "Format email belum benar, contoh: nama@perusahaan.com.";
  }

  if (!values.password) {
    next.password = "Isi kata sandi Anda.";
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    next.password = `Kata sandi minimal ${MIN_PASSWORD_LENGTH} karakter.`;
  }

  if (!values.confirmPassword) {
    next.confirmPassword = "Ulangi kata sandi Anda.";
  } else if (values.confirmPassword !== values.password) {
    next.confirmPassword = "Konfirmasi kata sandi tidak cocok.";
  }

  if (!values.agree) {
    next.agree = "Setujui syarat dan ketentuan untuk melanjutkan.";
  }

  return next;
}

export default function Register({
  appName = "Kiln",
  onSubmit = async () => {},
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name] || errors.form) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        delete next.form;
        return next;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const next = validateForm(form);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    try {
      await onSubmit({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
      });
    } catch (error) {
      setErrors({
        form:
          error?.message ||
          "Pendaftaran belum berhasil. Periksa kembali data Anda lalu coba lagi.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="register">
      <section className="register__card" aria-labelledby="register-title">
        <header className="register__head">
          <span className="register__mark" aria-hidden="true" />
          <span className="register__brand">{appName}</span>
        </header>

        <h1 id="register-title" className="register__title">
          Buat akun baru
        </h1>
        <p className="register__lead">
          Lengkapi data berikut untuk mulai menggunakan {appName}.
        </p>

        <form className="register__form" onSubmit={handleSubmit} noValidate>
          {errors.form && (
            <p className="register__alert" role="alert">
              {errors.form}
            </p>
          )}

          <div className="register__field">
            <label className="register__label" htmlFor="register-full-name">
              Nama lengkap
            </label>
            <input
              id="register-full-name"
              className="register__input"
              type="text"
              name="fullName"
              autoComplete="name"
              placeholder="Adib Nugraha"
              value={form.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "register-full-name-error" : undefined
              }
            />
            {errors.fullName && (
              <p id="register-full-name-error" className="register__error">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="register__field">
            <label className="register__label" htmlFor="register-email">
              Email
            </label>
            <input
              id="register-email"
              className="register__input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="nama@perusahaan.com"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "register-email-error" : undefined
              }
            />
            {errors.email && (
              <p id="register-email-error" className="register__error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="register__field">
            <label className="register__label" htmlFor="register-password">
              Password
            </label>
            <div className="register__control">
              <input
                id="register-password"
                className="register__input register__input--with-action"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="new-password"
                placeholder={`Minimal ${MIN_PASSWORD_LENGTH} karakter`}
                value={form.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "register-password-error" : undefined
                }
              />
              <button
                type="button"
                className="register__toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-controls="register-password"
                aria-pressed={showPassword}
              >
                {showPassword ? "Sembunyikan" : "Tampilkan"}
              </button>
            </div>
            {errors.password && (
              <p id="register-password-error" className="register__error">
                {errors.password}
              </p>
            )}
          </div>

          <div className="register__field">
            <label
              className="register__label"
              htmlFor="register-confirm-password"
            >
              Konfirmasi Password
            </label>
            <div className="register__control">
              <input
                id="register-confirm-password"
                className="register__input register__input--with-action"
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                autoComplete="new-password"
                placeholder="Ulangi password"
                value={form.confirmPassword}
                onChange={handleChange}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword
                    ? "register-confirm-password-error"
                    : undefined
                }
              />
              <button
                type="button"
                className="register__toggle"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-controls="register-confirm-password"
                aria-pressed={showConfirmPassword}
              >
                {showConfirmPassword ? "Sembunyikan" : "Tampilkan"}
              </button>
            </div>
            {errors.confirmPassword && (
              <p
                id="register-confirm-password-error"
                className="register__error"
              >
                {errors.confirmPassword}
              </p>
            )}
          </div>

          <div className="register__field">
            <label className="register__check" htmlFor="register-agree">
              <input
                id="register-agree"
                type="checkbox"
                name="agree"
                className="register__check-input"
                checked={form.agree}
                onChange={handleChange}
                aria-invalid={Boolean(errors.agree)}
                aria-describedby={
                  errors.agree ? "register-agree-error" : undefined
                }
              />
              <span className="register__check-box" aria-hidden="true" />
              <span>Saya menyetujui syarat dan ketentuan penggunaan.</span>
            </label>
            {errors.agree && (
              <p id="register-agree-error" className="register__error">
                {errors.agree}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="register__button"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? "Mendaftarkan akun" : "Daftar"}
          </button>
        </form>

        <p className="register__switch">
          Sudah punya akun?{" "}
          <Link className="register__link" to="/">
            Masuk
          </Link>
        </p>
      </section>
    </main>
  );
}
