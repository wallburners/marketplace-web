import { Button, InputText, Loader, Modal, Text } from "app/components";
import style from "./CreateCollectorForm.module.scss";
import { useEffect, useState } from "react";
import useTranslation from "i18n";
import { useForm } from "app/hooks";
import { LoginForm } from "app/forms";
import { useAuth } from "app/context";
import { userService } from "app/services";
import { Constants, Domains, Regexp } from "app/utils";

function ModalConfirmPassword({ email, onClose }) {
  const translation = useTranslation();
  const [message, setMessage] = useState();
  const [password, setPassword] = useState();
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);

  function handlePasswordChange(_data) {
    setMessage("");
    setPassword(_data.password);
    setDisabled(!_data.valid);
  }

  async function attachWallet() {
    setLoading(true)
    try {
      const user = await userService.attachWalletWithLogin(email, password);
      onClose(user);
    } catch (err) {
      if (err.message === userService.WALLET_ALREADY_SET) {
        setMessage(translation.message.accountAlreadyHasWallet);
      } else if (err.message === userService.DUPLICATE_WALLET) {
        setMessage(translation.message.walletAlreadyInUse);
      } else if (err.message === userService.INVALID_PASSWORD) {
        setMessage(translation.message.invalidLogin);
      } else {
        console.error(err);
        setMessage(err.message);
      }
    }
    setLoading(false)
  }

  return (
    <Modal onClose={() => onClose(false)} 
      title={translation.createCollector.passwordTitle}
    >
      <form onSubmit={attachWallet}>
        <LoginForm onChange={handlePasswordChange} withEmail={false} />
        {message && <div><Text color="red">{message}</Text></div>}
        { loading
          ? <Loader />
          : <Button submit disabled={disabled} onClick={attachWallet}
            type="small"
          >
            {translation.button.confirm}
          </Button>
        }
      </form>
    </Modal>
  );
}

export default function CreateCollectorForm({ onCreated, buttonText }) {
  const translation = useTranslation();
  const hasWallet = userService.isWalletAuthentified();
  const initForm = {
    name: "",
    description: "",
    email: "",
    cgvcheck: false,
  };
  if (!hasWallet) {
    initForm.password = "";
  }
  const { data, setData, getInputProps } = useForm(initForm);
  const { setUser } = useAuth();
  const [message, setMessage] = useState();
  const [emailInUse, setEmailInUse] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState(false);

  useEffect(() => {
    setMessage("");
    setEmailInUse(false);
  }, [data]);

  async function handleOnCreateCollector(event) {
    event.preventDefault();
    let user;
    try {
      user = await userService.createCollector(data);
      if (!hasWallet) {
        // Make sure the user is logged.
        user = await userService.loginWithPassword(data.email, data.password);
      }
      localStorage.setItem(Constants.WB_USER, JSON.stringify(user));
      setUser(user);
      return onCreated();
    } catch (error) {
      if (error.message === userService.DUPLICATE_EMAIL) {
        if (!hasWallet) {
          // Let(s try to login
          try {
            user = await userService.loginWithPassword(data.email, data.password);
            localStorage.setItem(Constants.WB_USER, JSON.stringify(user));
            setUser(user);
            return onCreated();
          } catch (err) {
            setEmailInUse(true);
          }
        } else {
          console.log('Email in use with wallet');
          setEmailInUse(true);
        }
      } else {
        console.error(error);
        setMessage(error.message);
      }
    }
  }

  function confirmPasswordDone(user) {
    setConfirmPassword(false);
    if (user) {
      localStorage.setItem(Constants.WB_USER, JSON.stringify(user));
      setUser(user);
      onCreated(true);
    }
  }

  return (<>
    { confirmPassword &&
      <ModalConfirmPassword onClose={confirmPasswordDone} email={data.email}/>
    }
    <form onSubmit={handleOnCreateCollector}>
      <div className={style.containerCreateCollectorForm}>
        <div className={style.container}>
          <Text type="h4">{translation.userInformations}</Text>
          <div className={style.rowContainer}>
            <InputText label={translation.lastname} {...getInputProps("name")} />
          </div>
          <div className={style.rowContainer}>
            <InputText
              required
              label={translation.email}
              regexp={Regexp.email}
              error={translation.message.formEmailInput}
              {...getInputProps("email")}
            />
          </div>
          { !hasWallet && (
            <div className={style.rowContainer}>
              <InputText
                required
                type="password"
                label={translation.password}
                regexp={Regexp.password}
                error={translation.message.formPasswordSize}
                {...getInputProps("password")}
              />
            </div>
          )}
          <div className={style.rowContainer}>
            <InputText
              type="textarea"
              label={translation.description}
              {...getInputProps("rawdescription")}
            />
          </div>
        </div>
        <hr className={style.hr} />
        <div className={style.cguContainer}>
          <input
            required
            id="cgu-checkbox"
            type="checkbox"
            onChange={() => setData({ ...data, cgvcheck: true })}
          />
          <Text>
            <label htmlFor="cgu-checkbox">
              {translation.cgu.text1}{" "}
              <Text linkTo={Domains.getConstant("CGV_URL")}
                    targetBlank color="highlight">
                {translation.cgu.text2}
              </Text>
            </label>
          </Text>
        </div>
      </div>
      {message && <Text color="red">{message}</Text>}
      {emailInUse &&
        <Text color="red">{translation.message.emailAlreadyInUse}</Text>
      }
      {hasWallet && emailInUse && (<>
        <Text color="red">{translation.createCollector.myEmail}</Text>
        <Text color="highlight" onClick={() => setConfirmPassword(true)}>
          {translation.message.clickHere}
        </Text>
        <Text color="red">{translation.createCollector.toAttach}</Text>
      </>)}
      <div className={style.buttonContainer}>
        <Button type="large" submit>{buttonText}</Button>
      </div>
    </form>
  </>);
}
