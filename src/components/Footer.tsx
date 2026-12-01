import { person, social } from "@/resources";
import { DmIcon, type DmIconName } from "./ui/icons";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="dm-footer">
      <div className="dm-wrap">
        <div className="dm-rule" aria-hidden="true" />
        <div className="dm-footer__inner">
          <span className="dm-mono">
            © {currentYear} / {person.name}
          </span>
          <div className="dm-footer__social">
            {social.map(
              (item) =>
                item.link && (
                  <a
                    key={item.name}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="dm-icon-btn"
                  >
                    <DmIcon name={item.icon as DmIconName} />
                  </a>
                ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
