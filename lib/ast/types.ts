import type {
  BlockContent,
  Content,
  DefinitionContent,
  Root,
} from "mdast";

export type DocAST = Root;
export type DocNode = Content;
export type DocBlock = BlockContent | DefinitionContent;

export function createDocAST(children: DocAST["children"] = []): DocAST {
  return {
    type: "root",
    children,
  };
}
