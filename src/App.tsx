import { Route, Routes } from "react-router"

import Question from "./pages/Question"
import Result from "./pages/Result"
import { convertToKnowledgeTree, type KnowledgeTree } from "./converter/tree"
import { useEffect, useState } from "react"

function App() {
  const [tree, setTree] = useState<KnowledgeTree>({} as KnowledgeTree);
  useEffect(() => {
    async function fetchTree() {
      const response = await fetch("/linuxBook/tree_531.json");
      const a = await response.json();
      const data = convertToKnowledgeTree(a);
      setTree(data);
    }
    fetchTree();
  }, [])
  return (
    <div>
      <Routes>
        <Route path="/question" element={<Question tree={tree}/>} />
        <Route path="/results/:resultId" element={<Result tree={tree}/>} />
      </Routes>
    </div>
  )
}

export default App
