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

  const getCellsText = useCallback((rawContentState?: any) => {
    console.log('first')
    rawContentState.blocks?.map((block: any) => {
      console.log('222222222', block.type)
      switch (block.type) {
        case 'atomic':
          const values = Object.values(rawContentState.entityMap) as any
          if (values && values.length && values[0]?.type === 'IMAGE') {
            console.log('valuesvalues', values)
            setImageCells(values)
          }
          break
        default:
          break
      }
    })
    return 'done'
  }, [])
  const convertRawToJSX = useCallback(
    (rawContentState: {blocks: any[]}) => {
      console.log('imageCells', imageCells)
      const blocks = rawContentState.blocks.map((block, index) => {
        const fontWeight = block.inlineStyleRanges[0]
          ? block.inlineStyleRanges.some((style: {style: string}) => style.style === 'BOLD')
          : false
        const underline = block.inlineStyleRanges[0]
          ? block.inlineStyleRanges.some((style: {style: string}) => style.style === 'UNDERLINE')
          : false
        const italic = block.inlineStyleRanges[0]
          ? block.inlineStyleRanges.some((style: {style: string}) => style.style === 'ITALIC')
          : false

        const baseStyles = {
          fontWeight: fontWeight ? 'bold' : 'normal',
          textDecorationLine: underline ? 'underline' : 'none',
          fontStyle: italic ? 'italic' : 'normal',
          fontSize: '12px',
          textAlign: 'left' as const,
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
              console.log('block.type', block.type)
              const key = block?.entityRanges.length && block.entityRanges[0].key
              if (imageCells && imageCells.length) {
                console.log('-=-=-=-=', imageCells)
                return imageCells.map((imageCell, idx) => {
                  if (idx === key) {
                    console.log('/*/**/*/*/*/', imageCell.data.src)
                    return <Image key={key} src={imageCell.data.src} />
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
    [isAboutUs]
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

  useEffect(() => {
    if (html) {
      getCellsText(convertToRaw(html))
    }
  }, [html])

  const draftJsContent = useMemo(() => {
    if (html) {
      return convertRawToJSX(convertToRaw(html))
    }
    return null
  }, [convertRawToJSX, html])

  if (html) {
    return <div>{draftJsContent}</div>
  }
  return null
}
