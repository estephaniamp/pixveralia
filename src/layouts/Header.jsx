import { useState } from "react";
import { UserRound } from "lucide-react";
import GlobalSearch from "../components/GlobalSearch";
import WaitlistModal from "../components/WaitlistModal";
import "./Header.css";

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header__welcome">
          <h1 className="header__greeting">¡Hola! 👋</h1>

          <p className="header__description">
            Revisa, da seguimiento y asegura la calidad de tus materiales
            creativos.
          </p>
        </div>

        <div className="header__actions">
          <GlobalSearch />

          <button
            type="button"
            className="header__profile"
            aria-label="Acceso a usuarios"
            aria-haspopup="dialog"
            onClick={() => setIsModalOpen(true)}
          >
            <UserRound size={21} strokeWidth={1.7} />
          </button>
        </div>
      </header>

      {isModalOpen && <WaitlistModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
