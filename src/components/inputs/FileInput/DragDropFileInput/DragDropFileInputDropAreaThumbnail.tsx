/* eslint-disable @next/next/no-img-element */
import { useCallback, useMemo } from "react";
import { BaseFileInputValue } from "../BaseFileInputValue";
import { ImageInputValue } from "../ImageInputValue";
import files from "../../../../../public/static/images/icons/files.svg";
import close from "../../../../../public/static/images/icons/Close.svg";
import { Button } from "@/components/button/Button";
import { KTSVG } from "@/components/icon/KSTVG";

export interface DragDropFileInputDragAreaThumbnailProps {
  file: BaseFileInputValue;
  onClose: (file: BaseFileInputValue) => void;
}

export const DragDropFileInputDragAreaThumbnail = ({
  file,
  onClose,
}: DragDropFileInputDragAreaThumbnailProps) => {
  const handleClose = useCallback(
    (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      e.stopPropagation();
      onClose && onClose(file);
    },
    [file, onClose]
  );

  const thumbnail = useMemo(() => {
    if (file instanceof ImageInputValue) {
      return (
        <img
          className="drag-drop-file-input-drop-area-thumbnail__image"
          src={file.url}
          alt={file.filename}
        />
      );
    }
    return (
      <div className="h-100 d-flex flex-column justify-content-center">
        <Button size="lg">
          <KTSVG path={files} />
        </Button>
        <span className="fs-8 lh-1 overflow-hidden">{file.filename}</span>
      </div>
    );
  }, [file]);

  return (
    <div className="drag-drop-file-input-drop-area-thumbnail">
      <Button
        type="button"
        className="drag-drop-file-input-drop-area-thumbnail__close-button"
        onClick={handleClose}
        size="sm"
      >
        <KTSVG path={close} />
      </Button>

      {thumbnail}
    </div>
  );
};
