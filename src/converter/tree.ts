import { convertString } from '../utils/values';

export type KnowledgeTree = {
  id: string;
  name: string;
  description: string;
//   segmentIds?: string[];
//   conceptIds?: string[];
  conceptOriginal?: string[];
  conceptShort?: string[];
  children: KnowledgeTree[];
};


export function convertToKnowledgeTree(data: any): KnowledgeTree {
  return {
    id: convertString(data.id) || crypto.randomUUID(),
    name: convertString(data.name),
    description: convertString(data.description),
    // segmentIds: Array.isArray(data.segmentIds) ? data.segmentIds.map(convertString) : [],
    // conceptIds: Array.isArray(data.conceptIds) ? data.conceptIds.map(convertString) : [],
    conceptOriginal: Array.isArray(data.conceptOriginal) ? data.conceptOriginal.map(convertString).filter(Boolean) : [],
    conceptShort: Array.isArray(data.conceptShort) ? data.conceptShort.map(convertString).filter(Boolean) : [],
    children: Array.isArray(data.children || []) ? data.children.map(convertToKnowledgeTree) : [],
  };
}

export function traverseTree(tree: KnowledgeTree, callback: (node: KnowledgeTree) => void) {
  callback(tree);
  for (const child of tree.children) {
    traverseTree(child, callback);
  }
}

export function findNodeById(tree: KnowledgeTree, id: string): KnowledgeTree | null {
  if (tree.id === id) {
    return tree;
  }
  for (const child of tree.children) {
    const result = findNodeById(child, id);
    if (result) {
      return result;
    }
  }
  return null;
}

export function findPathById(tree: KnowledgeTree, id: string): KnowledgeTree[] | null {
  if (tree.id === id) {
    return [tree];
  }
  for (const child of tree.children) {
    const path = findPathById(child, id);
    if (path) {
      return [tree, ...path];
    }
  }
  return null;
}

export function findParentNodeById(tree: KnowledgeTree, id: string): KnowledgeTree | null {
  for (const child of tree.children) {
    if (child.id === id) {
      return tree;
    }
    const result = findParentNodeById(child, id);
    if (result) {
      return result;
    }
  }
  return null;
}
