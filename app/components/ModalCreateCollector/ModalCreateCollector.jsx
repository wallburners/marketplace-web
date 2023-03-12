import { Description, Modal } from "app/components";
import style from "./ModalCreateCollector.module.scss";
import { CreateCollectorForm } from "app/forms";
import { userService } from "app/services";
import useTranslation from "i18n";

export default function ModalCreateCollector({ onClose }) {
  const translation = useTranslation();
  const hasWallet = userService.isWalletAuthentified();

  return (
    <Modal onClose={onClose} title={translation.createCollector.title}>
      <Description>{hasWallet
        ? translation.createCollector.walletText
        : translation.createCollector.noWalletText
      }</Description>
      <CreateCollectorForm
        onCreated={onClose}
        buttonText={translation.createCollector.createAccountButton}
      />
    </Modal>
  );
}
