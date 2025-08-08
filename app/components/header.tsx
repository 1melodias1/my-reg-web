"use client";

import Image from "next/image";

export default function Header() {
  return (
    <header>
      <a href="https://github.com/1melodias1" target="_blank" rel="noopener noreferrer">
        <button className="button">
          <Image
            src="/git.png"
            alt="GitHub Logo"
            width={24} // адаптируй под нужный размер
            height={24}
            className="logo"
            priority
          />
          <p className="text">My GitHub</p>
        </button>
      </a>
    </header>
  );
}
