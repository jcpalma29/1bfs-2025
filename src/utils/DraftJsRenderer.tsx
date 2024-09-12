/* eslint-disable @typescript-eslint/no-unused-vars */
import { useCallback, useMemo } from "react";
import { convertFromRaw, convertToRaw, EditorState } from "draft-js";
import { MetronicIcon } from "@/components/icon/MetronicIcon";

export interface DraftJsRendererProps {
  children?: string | null;
}

export const DraftJsRenderer = ({ children }: DraftJsRendererProps) => {
  const convertRawToJSX = useCallback((rawContentState: { blocks: any[] }) => {
    const blocks = rawContentState.blocks.map((block, index) => {
      const fontWeight = block.inlineStyleRanges[0]
        ? block.inlineStyleRanges.map(
            (style: { style: string }) => style.style === "BOLD"
          )
        : null;
      const underline = block.inlineStyleRanges[0]
        ? block.inlineStyleRanges.map(
            (style: { style: string }) => style.style === "UNDERLINE"
          )
        : null;
      const italic = block.inlineStyleRanges[0]
        ? block.inlineStyleRanges.map(
            (style: { style: string }) => style.style === "ITALIC"
          )
        : null;
      switch (block.type) {
        case "unstyled":
          return (
            <span
              key={index}
              style={{
                fontWeight: fontWeight ? "bold" : "normal",
                textDecorationLine: underline ? "underline" : "none",
                fontStyle: italic ? "italic" : "normal",
                textAlign: "left",
                fontSize: "12px",

              }}
            >
              {block.text}
              <br />
            </span>
          );

          case "ordered-list-item":
            return (
              <span
                key={index}
                style={{
                  fontSize: "13px",
                  color: "black",
                  paddingTop: "8px",
                  fontWeight: fontWeight ? "bold" : "normal",
                  textDecorationLine: "none",
                  fontStyle: italic ? "italic" : "normal",
                  textAlign: "left",
                  display: "block"
                }}
              >
                <MetronicIcon
                  path="/static/images/icons/check-mark-circle.svg"
                  size="sm"
                  color="success"
                />
                {`  ${block.text}`}
                <br />
              </span>
            );
          
          case "unordered-list-item":
            return (
              <span
                key={index}
                style={{
                  fontSize: "13px",
                  color: "black",
                  paddingTop: "8px",
                  fontWeight: fontWeight ? "bold" : "normal",
                  textDecorationLine: "none",
                  fontStyle: "normal",
                  textAlign: "left", 
                  display: "block" 
                }}
              >
                <MetronicIcon
                  path="/static/images/icons/check-mark-circle.svg"
                  size="sm"
                  color="success"
                />
                {`  ${block.text}`}
                <br />
              </span>
            );
        default:
          return null;
      }
    });
    return blocks.filter(Boolean);
  }, []);

  const html = useMemo(() => {
    if (children) {
      const storedState = EditorState.createWithContent(
        convertFromRaw(JSON.parse(children))
      );

      try {
        return storedState.getCurrentContent();
      } catch (e) {
        return null;
      }
    }
  }, [children]);

  const draftJsContent = useMemo(() => {
    if (html) {
      return convertRawToJSX(convertToRaw(html));
    }
    return null;
  }, [convertRawToJSX, html]);

  if (html) {
    return <div>{draftJsContent}</div>;
  }
  return null;
};
