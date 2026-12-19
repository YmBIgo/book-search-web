import { Link, useParams } from "react-router";
import { findNodeById, type KnowledgeTree } from "../converter/tree";
import BookLayout from "./BookLayout";

type Props = {
  tree: KnowledgeTree;
};

export default function Result({ tree }: Props) {
  const { resultId } = useParams<{ resultId: string }>();

  if (!tree.id) {
    return <BookLayout><p role="status">書籍データを読み込んでいます…</p></BookLayout>;
  }

  const node = resultId ? findNodeById(tree, resultId) : null;
  const questionUrl = node ? `/question?topic=${encodeURIComponent(node.id)}` : "/question";

  return (
    <BookLayout
      trail={<Link className="book-back" to={questionUrl}><span aria-hidden="true">←</span> 探索に戻る</Link>}
    >
      {node ? (
        <article className="book-result">
          <header className="book-hero">
            <p className="book-eyebrow">トピックの詳細</p>
            <h1 lang="en">{node.name}</h1>
            {node.id !== tree.id && <p lang="en">{tree.name}</p>}
          </header>

          {node.description && node.description !== node.name && (
            <section className="book-card">
              <h2>概要</h2>
              <p className="book-description" lang="en">{node.description}</p>
            </section>
          )}

          <section className="book-card">
            <div className="book-section-heading">
              <h2>関連する概念</h2>
              <span className="book-note">{node?.conceptShort?.length} 件</span>
            </div>
            {(node?.conceptShort?.length ?? 0) > 0 ? (
              <ul className="book-concepts" lang="en">
                {node?.conceptShort?.map((concept, index) => <li key={index}>{concept}</li>)}
              </ul>
            ) : (
              <p className="book-description">このトピックに登録された概念はありません。</p>
            )}
          </section>
        </article>
      ) : (
        <section className="book-card">
          <h1 className="book-missing-title">トピックが見つかりません</h1>
          <Link className="book-primary" to="/question">書籍を探索する <span aria-hidden="true">→</span></Link>
        </section>
      )}
    </BookLayout>
  );
}
