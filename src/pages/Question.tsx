import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { findPathById, type KnowledgeTree } from "../converter/tree";
import BookLayout from "./BookLayout";

type Props = {
  tree: KnowledgeTree;
};

export default function Question({ tree }: Props) {
  const [searchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!tree.id) {
    return <BookLayout><p role="status">書籍データを読み込んでいます…</p></BookLayout>;
  }

  const currentId = selectedId ?? searchParams.get("topic") ?? tree.id;
  const path = findPathById(tree, currentId) ?? [tree];
  const currentNode = path[path.length - 1];
  const parentNode = path.at(-2);
  const concepts = currentNode.conceptShort ?? [];
  const detailsUrl = `/results/${currentNode.id}`;

  return (
    <BookLayout>
      <section className="book-hero" aria-labelledby="book-title">
        <p className="book-eyebrow">書籍を探索</p>
        <h1 id="book-title" lang="en">{tree.name}</h1>
        <p>気になるトピックをたどって、本の内容を掘り下げましょう。</p>
      </section>

      <div className="book-grid">
        <section className="book-card" aria-labelledby="current-topic">
          <p className="book-eyebrow">現在のトピック</p>
          <h2 id="current-topic" lang="en">{currentNode.name}</h2>
          {currentNode.description && currentNode.description !== currentNode.name && (
            <p className="book-description" lang="en">{currentNode.description}</p>
          )}

          <section className="book-preview" aria-labelledby="selection-path">
            <h3 id="selection-path">ここまでの選択経路</h3>
            <ol className="book-path" lang="en">
              {path.map((node) => (
                <li key={node.id} aria-current={node === currentNode ? "step" : undefined}>
                  {node.name}
                </li>
              ))}
            </ol>
          </section>

          {concepts.length > 0 && (
            <div className="book-preview">
              <h3>主な概念</h3>
              <ul lang="en">
                {concepts.slice(0, 3).map((concept, index) => (
                  <li key={index}>{concept.length > 200 ? `${concept.slice(0, 200)}…` : concept}</li>
                ))}
              </ul>
              {concepts.length > 3 && <p className="book-note">ほか {concepts.length - 3} 件</p>}
            </div>
          )}

          <Link className="book-primary" to={detailsUrl}>
            詳細を見る <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="book-card book-choices" aria-labelledby="topic-choices">
          <h2 id="topic-choices">{currentNode.children.length ? "トピックを選ぶ" : "探索の終点"}</h2>
          {currentNode.children.length > 0 ? (
            <>
              <p className="book-description">興味のある項目を選んでください。</p>
              <ul className="book-options">
                {currentNode.children.map((child) => (
                  <li key={child.id}>
                    <button type="button" onClick={() => setSelectedId(child.id)}>
                      <span lang="en">{child.name}</span>
                      <span className="book-option-arrow" aria-hidden="true">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="book-description">このトピックの内容は「詳細を見る」から確認できます。</p>
          )}

          {parentNode && (
            <button className="book-back" type="button" onClick={() => setSelectedId(parentNode.id)}>
              <span aria-hidden="true">←</span> 前のトピックへ
            </button>
          )}
        </section>
      </div>
    </BookLayout>
  );
}
