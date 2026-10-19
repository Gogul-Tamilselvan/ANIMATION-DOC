import { SITE } from "@/content/site";
import { Reveal } from "./Reveal";
import s from "./Concept.module.css";

/** Footer strip — one grouped composition that fades upward once. */
export default function Footer() {
  const { title, footer } = SITE;
  return (
    <Reveal as="footer" kind="copy" className={s.footer}>
      <div className={s.footerMark}>
        <strong>{title.word}</strong>
        <span className={s.footerSmall}>{footer.credit}</span>
      </div>
      <a href="#top" className={s.footerSmall}>
        {footer.line}
      </a>
    </Reveal>
  );
}
