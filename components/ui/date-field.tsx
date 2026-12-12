"use client";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Popover } from "radix-ui";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];
const WEEKDAYS = [
  ["D", "domingo"],
  ["S", "segunda-feira"],
  ["T", "terça-feira"],
  ["Q", "quarta-feira"],
  ["Q", "quinta-feira"],
  ["S", "sexta-feira"],
  ["S", "sábado"],
] as const;
const MIN_YEAR = 1900;

type Ymd = { y: number; m: number; d: number };

const pad = (n: number) => String(n).padStart(2, "0");
const toIso = ({ y, m, d }: Ymd) => `${y}-${pad(m + 1)}-${pad(d)}`;
const toDisplay = ({ y, m, d }: Ymd) => `${pad(d)}/${pad(m + 1)}/${y}`;
const daysIn = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};
const isAllowed = (y: number, m: number, d: number) =>
  y >= MIN_YEAR && new Date(y, m, d).getTime() <= startOfToday().getTime();

function mask(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)];
  return parts.filter(Boolean).join("/");
}

function parseDisplay(text: string): Ymd | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!match) return null;
  const d = Number(match[1]);
  const m = Number(match[2]) - 1;
  const y = Number(match[3]);
  const date = new Date(y, m, d);
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m ||
    date.getDate() !== d ||
    !isAllowed(y, m, d)
  ) {
    return null;
  }
  return { y, m, d };
}

type Option = { value: number; label: string };

function Dropdown({
  label,
  value,
  options,
  onChange,
  onToggle,
}: {
  label: string;
  value: number;
  options: Option[];
  onChange: (value: number) => void;
  onToggle: (open: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();
  const selected = options.find((option) => option.value === value);

  function openList() {
    setActive(Math.max(0, options.findIndex((option) => option.value === value)));
    setOpen(true);
    onToggle(true);
  }
  function close(refocus: boolean) {
    setOpen(false);
    onToggle(false);
    if (refocus) buttonRef.current?.focus();
  }
  function choose(index: number) {
    const option = options[index];
    if (option) onChange(option.value);
    close(true);
  }

  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    list?.focus({ preventScroll: true });
    const item = list?.querySelector<HTMLElement>("[aria-selected='true']");
    if (list && item) {
      list.scrollTop = item.offsetTop - (list.clientHeight - item.clientHeight) / 2;
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) close(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const last = options.length - 1;
    switch (event.key) {
      case "ArrowDown":
        setActive((i) => Math.min(i + 1, last));
        break;
      case "ArrowUp":
        setActive((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        setActive(0);
        break;
      case "End":
        setActive(last);
        break;
      case "PageDown":
        setActive((i) => Math.min(i + 6, last));
        break;
      case "PageUp":
        setActive((i) => Math.max(i - 6, 0));
        break;
      case "Enter":
      case " ":
        choose(active);
        break;
      case "Escape":
        close(true);
        break;
      case "Tab":
        close(false);
        return;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <div className="dp-dd" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className="dp-dd-trigger"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? close(false) : openList())}
      >
        <span>{selected?.label}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {open && (
        <ul
          ref={listRef}
          className="dp-dd-list"
          role="listbox"
          aria-label={label}
          tabIndex={-1}
          aria-activedescendant={`${id}-${active}`}
          onKeyDown={onKeyDown}
          data-lenis-prevent
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-${index}`}
              role="option"
              data-index={index}
              aria-selected={option.value === value}
              data-active={index === active || undefined}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(index)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CalendarPanel({
  selected,
  onSelect,
  onDropdownToggle,
}: {
  selected: Ymd | null;
  onSelect: (value: Ymd) => void;
  onDropdownToggle: (open: boolean) => void;
}) {
  const [view, setView] = useState(() => {
    if (selected) return { y: selected.y, m: selected.m };
    const today = new Date();
    return { y: today.getFullYear() - 18, m: today.getMonth() };
  });
  const [focusDay, setFocusDay] = useState(() =>
    selected ? selected.d : Math.min(new Date().getDate(), daysIn(view.y, view.m)),
  );
  const gridRef = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(true);
  const today = startOfToday();
  const currentYear = today.getFullYear();

  useEffect(() => {
    if (!shouldFocus.current) return;
    gridRef.current
      ?.querySelector<HTMLButtonElement>(`[data-day="${focusDay}"]`)
      ?.focus();
  }, [view, focusDay]);

  const offset = new Date(view.y, view.m, 1).getDay();
  const total = daysIn(view.y, view.m);
  const cells: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: total }, (_, i) => i + 1),
  ];
  const canPrev = view.y > MIN_YEAR || view.m > 0;
  const canNext = view.y < currentYear || view.m < today.getMonth();

  function go(y: number, m: number, d: number, focus = false) {
    const clampedYear = Math.min(Math.max(y, MIN_YEAR), currentYear);
    const maxMonth = clampedYear === currentYear ? today.getMonth() : 11;
    const month = Math.min(Math.max(m, 0), maxMonth);
    let day = Math.min(d, daysIn(clampedYear, month));
    if (clampedYear === currentYear && month === today.getMonth()) {
      day = Math.min(day, today.getDate());
    }
    shouldFocus.current = focus;
    setView({ y: clampedYear, m: month });
    setFocusDay(day);
  }

  function move(days: number) {
    const next = new Date(view.y, view.m, focusDay + days);
    if (!isAllowed(next.getFullYear(), next.getMonth(), next.getDate())) return;
    go(next.getFullYear(), next.getMonth(), next.getDate(), true);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const shift = event.shiftKey ? 12 : 1;
    const keys: Record<string, () => void> = {
      ArrowLeft: () => move(-1),
      ArrowRight: () => move(1),
      ArrowUp: () => move(-7),
      ArrowDown: () => move(7),
      Home: () => move(-new Date(view.y, view.m, focusDay).getDay()),
      End: () => move(6 - new Date(view.y, view.m, focusDay).getDay()),
      PageUp: () => go(view.y, view.m - shift, focusDay, true),
      PageDown: () => go(view.y, view.m + shift, focusDay, true),
    };
    const action = keys[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  }

  function shiftMonth(delta: number) {
    const date = new Date(view.y, view.m + delta, 1);
    go(date.getFullYear(), date.getMonth(), focusDay);
  }

  const yearOptions: Option[] = Array.from(
    { length: currentYear - MIN_YEAR + 1 },
    (_, i) => ({ value: currentYear - i, label: String(currentYear - i) }),
  );
  const maxMonth = view.y === currentYear ? today.getMonth() : 11;
  const monthOptions: Option[] = MONTHS.slice(0, maxMonth + 1).map(
    (label, value) => ({ value, label }),
  );

  return (
    <div className="dp-panel">
      <div className="dp-head">
        <button
          type="button"
          className="dp-nav"
          aria-label="Mês anterior"
          disabled={!canPrev}
          onClick={() => shiftMonth(-1)}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="dp-selects">
          <Dropdown
            label="Mês"
            value={view.m}
            options={monthOptions}
            onChange={(m) => go(view.y, m, focusDay)}
            onToggle={onDropdownToggle}
          />
          <Dropdown
            label="Ano"
            value={view.y}
            options={yearOptions}
            onChange={(y) => go(y, view.m, focusDay)}
            onToggle={onDropdownToggle}
          />
        </div>
        <button
          type="button"
          className="dp-nav"
          aria-label="Próximo mês"
          disabled={!canNext}
          onClick={() => shiftMonth(1)}
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="dp-weekdays" aria-hidden="true">
        {WEEKDAYS.map(([short], index) => (
          <span key={index}>{short}</span>
        ))}
      </div>
      <div
        ref={gridRef}
        className="dp-grid"
        role="group"
        aria-label={`${MONTHS[view.m]} de ${view.y}`}
        onKeyDown={onKeyDown}
      >
        {cells.map((day, index) =>
          day === null ? (
            <span key={`blank-${index}`} />
          ) : (
            <button
              key={day}
              type="button"
              className="dp-day"
              data-day={day}
              tabIndex={day === focusDay ? 0 : -1}
              disabled={!isAllowed(view.y, view.m, day)}
              aria-pressed={
                selected?.y === view.y &&
                selected.m === view.m &&
                selected.d === day
              }
              aria-current={
                today.getFullYear() === view.y &&
                today.getMonth() === view.m &&
                today.getDate() === day
                  ? "date"
                  : undefined
              }
              onClick={() => onSelect({ y: view.y, m: view.m, d: day })}
            >
              {day}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

export function DateField({
  id,
  name,
  invalid,
  describedBy,
}: {
  id: string;
  name: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownOpen = useRef(false);
  const selected = parseDisplay(text);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Anchor asChild>
        <div className="dp-field">
          <input
            ref={inputRef}
            id={id}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="dd/mm/aaaa"
            maxLength={10}
            required
            value={text}
            onChange={(e) => setText(mask(e.target.value))}
            aria-invalid={invalid}
            aria-describedby={describedBy}
          />
          <input type="hidden" name={name} value={selected ? toIso(selected) : ""} />
          <Popover.Trigger asChild>
            <button
              type="button"
              className="dp-trigger"
              aria-label="Abrir calendário"
            >
              <CalendarDays size={20} aria-hidden="true" />
            </button>
          </Popover.Trigger>
        </div>
      </Popover.Anchor>
      <Popover.Portal>
        <Popover.Content
          className="dp-popover"
          align="start"
          sideOffset={8}
          collisionPadding={16}
          onOpenAutoFocus={(event) => event.preventDefault()}
          onEscapeKeyDown={(event) => {
            if (dropdownOpen.current) event.preventDefault();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            inputRef.current?.focus();
          }}
        >
          <CalendarPanel
            selected={selected}
            onDropdownToggle={(isOpen) => {
              dropdownOpen.current = isOpen;
            }}
            onSelect={(value) => {
              setText(toDisplay(value));
              setOpen(false);
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
