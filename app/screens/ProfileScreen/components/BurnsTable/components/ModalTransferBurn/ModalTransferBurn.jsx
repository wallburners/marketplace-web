import { Loader, Modal, Text } from "app/components";
import style from "./ModalTransferBurn.module.scss";
import { useEffect, useState } from "react";
import { burnService } from "app/services";
import useTranslation from "i18n";

export default function ModalTransferBurn({ burn, onClose }) {
  const [qrCodeData, setQrCodeData] = useState();
  const [error, setError] = useState();
  const translation = useTranslation();

  useEffect(() => {
    (async function () {
      try {
        let qrCode = await burnService.transfer(burn.id);
        console.debug(qrCode);
        setQrCodeData(qrCode);
      } catch (error) {
        console.error("Can't transfer burn", error);
        setError(translation.modalTransferBurn.error);
      }
    })();
  }, []);

  return (
    <Modal onClose={onClose} title={translation.modalTransferBurn.title}>
      <div className={style.container}>
        <div className={style.containerLeft}>
          <div>
            <Text type="h5">{translation.modalTransferBurn.step} 1</Text>
            <div>
              <Text>{translation.modalTransferBurn.step1}</Text>
            </div>
          </div>
          <div>
            <Text type="h5">{translation.modalTransferBurn.step} 2</Text>
            <div>
              <Text>{translation.modalTransferBurn.step2}</Text>
            </div>
          </div>
          <div>
            <Text type="h5">{translation.modalTransferBurn.step} 3</Text>
            <div>
              <Text>{translation.modalTransferBurn.step3}</Text>
            </div>
          </div>
        </div>
        <div className={style.containerRight}>
          {!error && !qrCodeData && <Loader size={48} />}
          {error && <Text type="small">{error}</Text>}
          {qrCodeData && (
            <img
              className={style.image}
              src={`https://qrickit.com/api/qr.php?d=${encodeURIComponent(qrCodeData)}&qrsize=256`}
            />
          )}
        </div>
      </div>
    </Modal>
  );
}
