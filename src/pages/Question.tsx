import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { findPathById, searchNodes, type KnowledgeTree } from "../converter/tree";
import BookLayout from "./BookLayout";

type Props = {
  tree: KnowledgeTree;
};

export default function Question({ tree }: Props) {
  const [searchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  if (!tree.id) {
    return <BookLayout><p role="status">書籍データを読み込んでいます…</p></BookLayout>;
  }

  const currentId = selectedId ?? searchParams.get("topic") ?? tree.id;
  const path = findPathById(tree, currentId) ?? [tree];
  const currentNode = path[path.length - 1];
  const sortedChildren = [...currentNode.children].sort((a, b) =>
    Math.min(...(a.segmentIds ?? []).map(Number)) - Math.min(...(b.segmentIds ?? []).map(Number))
  );
  const parentNode = path.at(-2);
  const concepts = currentNode.conceptShort ?? [];
  const detailsUrl = `/results/${currentNode.id}`;
  const searchResults = searchNodes(tree, query);

  return (
    <BookLayout>
      <section className="book-hero" aria-labelledby="book-title">
        <p className="book-eyebrow">書籍を探索</p>
        <h1 id="book-title" lang="en">{tree.name}</h1>
        <p>気になるトピックをたどって、本の内容を掘り下げましょう。</p>
      </section>

      <section className="book-card book-search" aria-labelledby="node-search">
        <h2 id="node-search"><label htmlFor="search-query">トピックを検索</label></h2>
        <input
          className="book-search-input"
          id="search-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="キーワードをスペースで区切って入力"
        />
        {query.trim() && (
          <>
            <p className="book-note" role="status">
              {searchResults.length > 0 ? `検索結果 ${searchResults.length} 件（最大10件）` : "一致するトピックが見つかりませんでした。"}
            </p>
            {searchResults.length > 0 && (
              <ul className="book-options">
                {searchResults.map((node) => (
                  <li key={node.id}>
                    <button type="button" onClick={() => {
                      setSelectedId(node.id);
                      setQuery("");
                    }}>
                      <span>
                        {node.name}
                        {node.description && node.description !== node.name && (
                          <small className="book-search-description">{node.description}</small>
                        )}
                      </span>
                      <span className="book-option-arrow" aria-hidden="true">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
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
                {sortedChildren.map((child) => (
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
