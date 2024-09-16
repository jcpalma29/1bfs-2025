/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import Webcam from "react-webcam";
import { ImageInputValue } from "../inputs/FileInput/ImageInputValue";
import { TableActionModalProps } from "@/hooks/useTableActionModal";
import { BlobUtils } from "@/utils/BlobUtils";
import { SweetAlert } from "./SweetAlert";
import trash from "../../../public/static/images/icons/trash.svg";
import check from "../../../public/static/images/icons/check.svg";
import { KTSVG } from "../icon/KSTVG";

export interface CustomerTakePhotoModalProps extends TableActionModalProps {
  onSubmit: (photo: ImageInputValue) => void;
}

const videoConstraints = {
  width: 720,
  height: 720,
  facingMode: "environment",
};

export const CustomerTakePhotoModal = ({
  onClose,
  isOpen,
  onSubmit,
}: CustomerTakePhotoModalProps) => {
  const [image, setImage] = useState<ImageInputValue>();
  const webcamRef = useRef<Webcam>(null);

  const getScreenshot = useCallback(() => {
    const src = webcamRef.current?.getScreenshot();
    if (src) {
      const blob = BlobUtils.convertBase64ToBlob(src);
      const screenshot = new ImageInputValue(blob, new Date().toISOString());
      setImage(screenshot);
    }
  }, []);

  const handleSubmit = useCallback(() => {
    if (image) {
      onSubmit(image);
    }
  }, [image, onSubmit]);
  const handleRetake = useCallback(() => {
    if (image) {
      setImage(undefined);
    }
  }, [image]);

  useEffect(() => {
    if (!isOpen) {
      setImage(undefined);
    }
  }, [isOpen]);

  return (
    <SweetAlert open={isOpen} onClose={onClose} showConfirmButton={false}>
      <div className="d-flex flex-column">
        <div className="d-flex mb-3 overflow-auto">
          {image && (
            <div className="w-100">
              <img
                style={{ height: "100%" }}
                src={image.url}
                alt={image.filename}
              />
            </div>
          )}
        </div>
        {!image && (
          <div>
            <Webcam
              className="w-100"
              videoConstraints={videoConstraints}
              screenshotFormat="image/jpeg"
              ref={webcamRef}
            />
          </div>
        )}

        <div className="d-flex justify-content-end mt-3">
          <Button
            size="sm"
            disabled={image === undefined}
            className="mx-3"
            onClick={handleRetake}
          >
            <KTSVG path={trash} />
          </Button>

          <Button
            variant="primary"
            onClick={getScreenshot}
            disabled={image !== undefined}
          >
            Capture
          </Button>

          <Button
            size="sm"
            disabled={image === undefined}
            className="ms-3"
            onClick={handleSubmit}
          >
            <KTSVG path={check} />
          </Button>
  
        </div>
      </div>
    </SweetAlert>
  );
};
