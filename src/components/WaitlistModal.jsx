import { useEffect, useRef, useState } from "react";
import { UserRound, X, Mail } from "lucide-react";
import "./WaitlistModal.css";

export default function WaitlistModal({ onClose }) {
  const dialogRef = useRef(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();

    return () => dialog.close();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const waitlist = JSON.parse(
        localStorage.getItem("pixveralia-waitlist") || "[]",
      );

      const normalizedEmail = email.trim().toLowerCase();

      if (waitlist.includes(normalizedEmail)) {
        setError("Este correo ya está registrado localmente.");
        return;
      }

      localStorage.setItem(
        "pixveralia-waitlist",
        JSON.stringify([...waitlist, normalizedEmail]),
      );

      setSubmitted(true);
    } catch {
      setError("No pudimos guardar el correo. Inténtalo de nuevo.");
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="waitlist-modal"
      aria-labelledby="waitlist-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="waitlist-modal__content">
        <button
          type="button"
          className="waitlist-modal__close"
          aria-label="Cerrar ventana"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="waitlist-modal__icon">
          {submitted ? (
            <Mail size={28} strokeWidth={1.5} />
          ) : (
            <UserRound size={28} strokeWidth={1.5} />
          )}
        </div>

        {submitted ? (
          <>
            <h2 id="waitlist-title">¡Gracias por tu interés!</h2>

            <p role="status">
              Tu correo se ha guardado en este navegador. Esta es una versión de
              demostración y todavía no enviamos notificaciones.
            </p>

            <button
              type="button"
              className="waitlist-modal__submit"
              onClick={onClose}
            >
              Entendido
            </button>
          </>
        ) : (
          <>
            <h2 id="waitlist-title">¡Estamos preparando algo genial!</h2>

            <p>
              Muy pronto podrás crear tu cuenta y gestionar tus proyectos desde
              cualquier dispositivo.
            </p>

            <p>Registra tu interés en esta nueva funcionalidad.</p>

            <form className="waitlist-modal__form" onSubmit={handleSubmit}>
              <label htmlFor="waitlist-email">Correo electrónico</label>

              <input
                id="waitlist-email"
                type="email"
                placeholder="nombre@correo.com"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
                required
              />

              {error && (
                <p className="waitlist-modal__error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="waitlist-modal__submit">
                Registrar mi interés
              </button>

              <small>
                Versión de demostración. Tu correo se guardará únicamente en
                este navegador.
              </small>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
