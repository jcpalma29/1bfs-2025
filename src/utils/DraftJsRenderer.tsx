/* eslint-disable @typescript-eslint/no-unused-vars */
import {useCallback, useEffect, useMemo, useState} from 'react'
import {convertFromRaw, convertToRaw, EditorState} from 'draft-js'
import {Image} from 'react-bootstrap'
import {monumentExtendedRegular, robotoCondensed} from './Fonts'
import _ from 'lodash'

export interface DraftJsRendererProps {
  children?: string | null
  isAboutUs?: boolean
  isNews?: boolean
}

interface CellImageProps {
  type: string
  data: {
    src: string
  }
}

export const DraftJsRenderer = ({children, isAboutUs, isNews}: DraftJsRendererProps) => {
  const [imageCells, setImageCells] = useState<CellImageProps[]>([])

  const getCellsText = (rawContentState?: any) => {
    return rawContentState.blocks?.map((block: any) => {
      const values = Object.values(rawContentState.entityMap) as any
      if (values?.length && values[0]?.type === 'IMAGE') {
        setImageCells(values)
        return values
      } else {
        return null
      }
    })
  }

  const convertRawToJSX = useCallback(
    (rawContentState: {blocks: any[]}, imgCell: CellImageProps[]) => {
      const blocks = rawContentState.blocks.map((block, index) => {
        let alignMent: any = 'left'
        const fontWeight = block.inlineStyleRanges[0]
          ? block.inlineStyleRanges.some((style: {style: string}) => style.style === 'BOLD')
          : false
        const underline = block.inlineStyleRanges[0]
          ? block.inlineStyleRanges.some((style: {style: string}) => style.style === 'UNDERLINE')
          : false
        const italic = block.inlineStyleRanges[0]
          ? block.inlineStyleRanges.some((style: {style: string}) => style.style === 'ITALIC')
          : false
        const right =
          block.inlineStyleRanges[0] &&
          block.inlineStyleRanges.some((style: {style: string}) => style.style === 'right')
        const center =
          block.inlineStyleRanges[0] &&
          block.inlineStyleRanges.some((style: {style: string}) => style.style === 'center')

        if (right) {
          alignMent = 'right'
        } else if (center) {
          alignMent = 'center'
        }

        const baseStyles = {
          fontWeight: fontWeight ? 'bold' : 'normal',
          textDecorationLine: underline ? 'underline' : 'none',
          fontStyle: italic ? 'italic' : 'normal',
          fontSize: '12px',
          // textAlign: 'left' as const,
          textAlign: alignMent,
        }

        const indentLevel = block.depth ? block.depth * 15 : 5
        if (isAboutUs) {
          if (block.type === 'header-one') {
            return (
              <h2
                key={index}
                className={`text-white text-uppercase ${monumentExtendedRegular.className}`}
              >
                {block.text}
                <br />
              </h2>
            )
          } else {
            return (
              <h3 key={index} className={`text-white ${robotoCondensed.className}`}>
                {block.text}
                <br />
              </h3>
            )
          }
        } else {
          switch (block.type) {
            case 'atomic':
              const key = block?.entityRanges.length && block.entityRanges[0].key
              if (imgCell && imgCell.length > 0) {
                return imgCell.map((imgCel, idx) => {
                  if (idx === key) {
                    return (
                      <div style={{textAlign: alignMent}}>
                        <Image
                          key={key}
                          src={imgCel.data.src}
                          className={`img-fluid ${isNews ? 'mb-3' : ''}`}
                          alt=''
                          fluid
                        />
                      </div>
                    )
                  }
                })
              }
            case 'header-one':
              return (
                <h2
                  key={index}
                  className={`text-white text-uppercase ${monumentExtendedRegular.className}`}
                >
                  {block.text}
                  <br />
                </h2>
              )
            case 'header-two':
              return (
                <h3 key={index} className={`text-white ${robotoCondensed.className}`}>
                  {block.text}
                  <br />
                </h3>
              )

            case 'unstyled':
              return (
                <span
                  key={index}
                  style={{
                    ...baseStyles,
                    paddingLeft: isNews ? '0' : '28px',
                    display: 'block',
                  }}
                  className={isNews ? `fs-5 ${robotoCondensed.className}` : ''}
                >
                  {block.text}
                  <br />
                </span>
              )

            // case 'ordered-list-item':
            case 'unordered-list-item':
              return (
                <span
                  key={index}
                  style={{
                    ...baseStyles,
                    paddingLeft: `${indentLevel}px`,
                    display: 'block',
                    fontSize: '13px',
                    color: 'black',
                    paddingTop: '8px',
                  }}
                >
                  <Image
                    src='/static/images/icons/check-mark-circle.svg'
                    alt=''
                    width={15}
                    height={15}
                  />
                  {`  ${block.text}`}
                  <br />
                </span>
              )

            default:
              return null
          }
        }
      })
      return blocks.filter(Boolean)
    },
    [isAboutUs, isNews]
  )

  const html = useMemo(() => {
    if (children) {
      const storedState = EditorState.createWithContent(convertFromRaw(JSON.parse(children)))
      try {
        return storedState.getCurrentContent()
      } catch (e) {
        return null
      }
    }
  }, [children])

  const draftJsContent = useMemo(() => {
    if (html) {
      const imgCell = getCellsText(convertToRaw(html))
      return convertRawToJSX(convertToRaw(html), imgCell[0])
    }
    return null
  }, [convertRawToJSX, html])

  if (html) {
    return <div>{draftJsContent}</div>
  }
  return null
}
