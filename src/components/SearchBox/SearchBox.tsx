import { useState, useRef } from "react";
import type { ChangeEvent } from "react";
interface SearchBoxProps {
  onSubmit: (value: string) => void;
}

export default function SearchBox({ onSubmit }: SearchBoxProps) {
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (ev: ChangeEvent<HTMLInputElement>) => {
    setSearch(ev.target.value);
  };
  const handleSubmit = (ev: ChangeEvent<HTMLFormElement>) => {
    ev.preventDefault();
    onSubmit(search);
  };
  const handleClickClear = () => {
    setSearch("");
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="search"
        value={search}
        onChange={handleChange}
        ref={inputRef}
      />
      <button type="button" onClick={handleClickClear}>
        Clear
      </button>
      <button type="submit">Submit</button>
    </form>
  );
}
