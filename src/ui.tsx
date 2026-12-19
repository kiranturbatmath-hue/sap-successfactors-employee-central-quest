import { useEffect, useRef, type ReactNode } from "react";
import {
  X,
  Search,
  ArrowRight,
  Check,
  Lightbulb,
  TriangleAlert,
} from "lucide-react";
import { byId, mentors } from "./course";
import { labels, options, type Values, type Game } from "./engine";
export type Api = {
  g: Game;
  save: (p: Partial<Game>) => void;
  go: (p: string) => void;
  start: (id: string, stage?: number) => void;
  play: (m: number, t?: number) => void;
  toast: (s: string) => void;
};
export const Avatar = ({
  id = 0,
  size = 40,
}: {
  id?: number;
  size?: number;
}) => (
  <span
    className={"avatar face" + id}
    style={{ width: size, height: size }}
    aria-hidden
  />
);
export function Mentor({
  id = 0,
  children,
}: {
  id?: number;
  children: ReactNode;
}) {
  const [name, role] = mentors[id];
  return (
    <div className="mentor flex gap-4 items-center">
      <Avatar id={[1, 2, 3, 2, 3, 2][id]} size={60} />
      <div>
        <strong>{name}</strong>
        <small> · {role}</small>
        <p>{children}</p>
      </div>
    </div>
  );
}
export function SearchBox({
  value,
  set,
  placeholder,
  auto = false,
}: {
  value: string;
  set: (s: string) => void;
  placeholder: string;
  auto?: boolean;
}) {
  return (
    <label className="searchbox flex items-center gap-3">
      <Search size={19} />
      <input
        aria-label={placeholder}
        autoFocus={auto}
        value={value}
        onChange={(e) => set(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button aria-label="Clear search" onClick={() => set("")}>
          <X size={17} />
        </button>
      )}
    </label>
  );
}
export function Modal({
  title,
  children,
  close,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className={wide ? "wide" : ""}
    >
      <section>
        <div className="spread mb-5 gap-3">
          <h2>{title}</h2>
          <button className="iconbtn" onClick={close} aria-label="Close dialog">
            <X />
          </button>
        </div>
        {children}
      </section>
    </dialog>
  );
}
export function Feedback({
  ok,
  children,
}: {
  ok?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      role="status"
      className={
        "feedback flex items-start gap-3 " +
        (ok === undefined ? "info" : ok ? "good" : "warn")
      }
    >
      {ok === undefined ? (
        <Lightbulb size={20} />
      ) : ok ? (
        <Check size={20} />
      ) : (
        <TriangleAlert size={19} />
      )}
      <div>{children}</div>
    </div>
  );
}
export function Next({
  children,
  onClick,
  disabled = false,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button className="primary" disabled={disabled} onClick={onClick}>
      {children}
      <ArrowRight size={18} />
    </button>
  );
}
export function Field({
  id,
  c,
  set,
  label,
  type,
  choices,
  guide = false,
}: {
  id: string;
  c: Values;
  set: (k: string, v: string) => void;
  label?: string;
  type?: string;
  choices?: string[];
  guide?: boolean;
}) {
  const l = byId[id],
    list =
      choices ||
      options[id] ||
      (l ? (l.index % 2 ? [l.good, l.bad] : [l.bad, l.good]) : null);
  return (
    <label className="field">
      {label || labels[id] || l?.label || id}
      {list ? (
        <select value={c[id] || ""} onChange={(e) => set(id, e.target.value)}>
          <option disabled value="">
            Select…
          </option>
          {list.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      ) : (
        <input
          type={type || "text"}
          maxLength={80}
          value={c[id] ?? ""}
          onChange={(e) => set(id, e.target.value)}
        />
      )}
      {guide && l && <small>{l.goal}</small>}
    </label>
  );
}
export function Flow({ nodes }: { nodes: ReactNode[] }) {
  return (
    <div className="flow">
      {nodes.map((x, i) => (
        <div key={i}>{x}</div>
      ))}
    </div>
  );
}
export function Bar({ pct }: { pct: number }) {
  return (
    <div className="bar" aria-hidden>
      <div style={{ width: pct + "%" }} />
    </div>
  );
}
export const disclaimer =
  "Fictional training simulation. NovaCorp policies and simplified checks are specific to the game. Actual SAP tools and procedures depend on release, configuration and permissions.";
