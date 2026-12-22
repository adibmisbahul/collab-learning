import { useState } from "react";
import "./Login.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login({ appName = "Kiln", onSubmit = async () => {} }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const next = {};
    if (!email.trim()) next.email = "Isi alamat email Anda.";
    else if (!EMAIL_PATTERN.test(email.trim()))
      next.email = "Format email belum benar, contoh: nama@perusahaan.com.";
    if (!password) next.password = "Isi kata sandi Anda.";
    else if (password.length < 8)
      next.password = "Kata sandi minimal 8 karakter.";
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    try {
      await onSubmit({ email: email.trim(), password, remember });
    } catch (error) {
      setErrors({
        form:
          error?.message ||
          "Email atau kata sandi tidak cocok. Periksa lagi lalu coba masuk.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login">
      <section className="card" aria-labelledby="login-title">
        <header className="card__head">
          <span className="card__mark" aria-hidden="true" />
          <span className="card__brand">{appName}</span>
        </header>

        <h1 id="login-title" className="card__title">
          Masuk ke akun Anda
        </h1>
        <p className="card__lead">
          Gunakan email dan kata sandi yang terdaftar.
        </p>

        <form className="form" onSubmit={handleSubmit} noValidate>
          {errors.form && (
            <p className="form__alert" role="alert">
              {errors.form}
            </p>
          )}

          <div className="field">
            <label className="field__label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="field__input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="nama@perusahaan.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="field__error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="field">
            <div className="field__row">
              <label className="field__label" htmlFor="password">
                Kata sandi
              </label>
              <a className="link" href="/lupa-kata-sandi">
                Lupa kata sandi?
              </a>
            </div>
            <div className="field__control">
              <input
                id="password"
                className="field__input field__input--with-action"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "password-error" : undefined
                }
              />
              <button
                type="button"
                className="field__toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-pressed={showPassword}
              >
                {showPassword ? "Sembunyikan" : "Tampilkan"}
              </button>
            </div>
            {errors.password && (
              <p id="password-error" className="field__error">
                {errors.password}
              </p>
            )}
          </div>

          <label className="check">
            <input
              type="checkbox"
              className="check__input"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span className="check__box" aria-hidden="true" />
            <span className="check__text">Ingat saya di perangkat ini</span>
          </label>

          <button
            type="submit"
            className="button"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? "Memeriksa akun" : "Masuk"}
          </button>
        </form>

        <p className="card__switch">
          Belum punya akun?{" "}
          <a className="link" href="/register">
            Daftar
          </a>
        </p>
      </section>
    </main>
  );
}
