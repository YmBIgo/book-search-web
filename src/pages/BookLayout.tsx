import type { ReactNode } from "react";
import { Link } from "react-router";
import "./book.css";

type Props = {
  children: ReactNode;
  trail?: ReactNode;
};

export default function BookLayout({ children, trail }: Props) {
  return (
    <div className="book-page">
      <header className="book-header">
        <div className="book-header-inner">
          <Link className="book-brand" to="/question">
            <span className="book-mark" aria-hidden="true" />
            BookSearch
          </Link>
          {trail}
        </div>
      </header>
      <main className="book-main">{children}</main>
    </div>
  );
}
