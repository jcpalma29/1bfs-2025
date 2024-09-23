/* eslint-disable @typescript-eslint/no-unused-vars */
import { useCallback, useMemo } from "react";
import { convertFromRaw, convertToRaw, EditorState } from "draft-js";
import Image from "next/image";
import { monumentExtendedRegular, robotoCondensed } from "./Fonts";

export interface DraftJsRendererProps {
  children?: string | null;
  isAboutUs?: boolean;
}

export const DraftJsRenderer = ({ children, isAboutUs }: DraftJsRendererProps) => {
  const convertRawToJSX = useCallback(
    (rawContentState: { blocks: any[] }) => {
      const blocks = rawContentState.blocks.map((block, index) => {
        const fontWeight = block.inlineStyleRanges[0]
          ? block.inlineStyleRanges.some(
              (style: { style: string }) => style.style === "BOLD"
            )
          : false;
        const underline = block.inlineStyleRanges[0]
          ? block.inlineStyleRanges.some(
              (style: { style: string }) => style.style === "UNDERLINE"
            )
          : false;
        const italic = block.inlineStyleRanges[0]
          ? block.inlineStyleRanges.some(
              (style: { style: string }) => style.style === "ITALIC"
            )
          : false;

        const baseStyles = {
          fontWeight: fontWeight ? "bold" : "normal",
          textDecorationLine: underline ? "underline" : "none",
          fontStyle: italic ? "italic" : "normal",
          fontSize: "12px",
          textAlign: "left" as const,
        };

        const indentLevel = block.depth ? block.depth * 15 : 5;
        if (isAboutUs) {
          if (block.type === "header-one") {
            return (
              <h2
                key={index}
                className={`text-white text-uppercase ${monumentExtendedRegular.className}`}
              >
                {block.text}
                <br />
              </h2>
            );
          } else {
            return (
              <h3
                key={index}
                className={`text-white ${robotoCondensed.className}`}
              >
                {block.text}
                <br />
              </h3>
            );
          }
        } else {
          switch (block.type) {
            case "header-one":
              return (
                <h2
                  key={index}
                  className={`text-white text-uppercase ${monumentExtendedRegular.className}`}
                >
                  {block.text}
                  <br />
                </h2>
              );
            case "header-two":
              return (
                <h3
                  key={index}
                  className={`text-white ${robotoCondensed.className}`}
                >
                  {block.text}
                  <br />
                </h3>
              );

            case "unstyled":
              return (
                <span
                  key={index}
                  style={{
                    ...baseStyles,
                    paddingLeft: "28px",
                    display: "block",
                  }}
                >
                  {block.text}
                  <br />
                </span>
              );

            case "ordered-list-item":
            case "unordered-list-item":
              return (
                <span
                  key={index}
                  style={{
                    ...baseStyles,
                    paddingLeft: `${indentLevel}px`,
                    display: "block",
                    fontSize: "13px",
                    color: "black",
                    paddingTop: "8px",
                  }}
                >
                  <Image
                    src="/static/images/icons/check-mark-circle.svg"
                    alt=""
                    width={15}
                    height={15}
                  />
                  {`  ${block.text}`}
                  <br />
                </span>
              );

            default:
              return null;
          }
        }
      });
      return blocks.filter(Boolean);
    },
    [isAboutUs]
  );

  const html = useMemo(() => {
    if (children) {
      try {
        const storedState = EditorState.createWithContent(
          convertFromRaw(JSON.parse(children))
        );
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
