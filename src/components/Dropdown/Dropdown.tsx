"use client";

import { useEffect, useRef, useState } from "react";
import css from "./Dropdown.module.css";

interface DropdownProps {
  options: string[];
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  displayValue?: string;
}

export default function Dropdown({
  options,
  value,
  placeholder,
  onChange,
  displayValue,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className={css.dropdown} ref={dropdownRef}>
      <button
        type="button"
        className={css.trigger}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span>{displayValue || value || placeholder}</span>
        <span className={`${css.arrow} ${isOpen ? css.arrowUp : ""}`} />
      </button>

      {isOpen && (
        <ul className={css.options} role="listbox">
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                className={`${css.option} ${
                  value === option ? css.selected : ""
                }`}
                onClick={() => handleSelect(option)}
                role="option"
                aria-selected={value === option}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
