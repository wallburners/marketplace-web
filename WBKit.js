const LOGIN_URL = "/api/v2/login";
const GET_ME_URL = "/api/v2/collector/";

function loadWeb3(callback) {
  const existingScript = document.getElementById("web3script");
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/web3/1.7.0/web3.min.js";
    script.id = "Web3";
    document.body.appendChild(script);
    script.onload = () => {
      console.debug("Web3 loaded");
      if (callback) {
        callback();
      }
    };
  }
  if (existingScript && callback) {
    console.debug("Web3 already loaded");
    callback();
  }
}

function isMetaMaskInstalledOrForce() {
  if (
    typeof window.ethereum === "undefined"
    || window.ethereum.isMetaMask !== true
  ) {
    console.log('MetaMask not installed => sending to dlink');
    window.location = `https://metamask.app.link/dapp/wallburners.art${window.location.pathname}`;
    return false;
  }
  return true;
}

function throwError(callback, message, error = "") {
  console.error(message, error);
  return callback({ message, error });
}

function getCurrentUser(successCb, errorCb) {
  if (!isMetaMaskInstalledOrForce()) {
    return throwError(errorCb, "MetaMask is not installed");
  }
  loadWeb3(async function () {
    let user = {};
    let userString = localStorage.getItem("WB_USER");
    if (!userString) {
      const msg = 'Current user is empty';
      console.log(msg)
      errorCb({ message: msg, error: ''});
      return;
    }
    try {
      user = JSON.parse(userString);
    } catch (error) {
      return throwError(errorCb, "Can't parse user data from localstorage", error);
    }
    try {
      const web3Instance = new Web3(Web3.givenProvider);
      let accounts = await web3Instance.eth.requestAccounts();
      let ethAddr = accounts[0];
      if (ethAddr && user.ethAddr?.toLowerCase() === ethAddr.toLowerCase()) {
        return successCb(user);
      } else {
        return throwError(errorCb, "Web3 user ethaddr is not the same as the one stored into the marketplace");
      }
    } catch (error) {
      return throwError(errorCb, "Can't get user from Web3", error);
    }
  });
}

function signin(successCb, errorCb, meURL = '/me') {
  if (!isMetaMaskInstalledOrForce()) {
    return throwError(errorCb, "MetaMask is not installed");
  }
  loadWeb3(async function () {
    try {
      const web3Instance = new Web3(Web3.givenProvider);
      let accounts = await web3Instance.eth.requestAccounts();

      if (accounts.length) {
        fetch(LOGIN_URL).then(async loginResponse => {
          if (loginResponse.status === 401) {
            const authenticateHdr = loginResponse.headers.get("www-authenticate");
            const bearerStart = 'Bearer realm="wbr", challenge="';
            const challenge = authenticateHdr.slice(bearerStart.length, -1);
            try {
              let responseSign = await web3Instance.eth.personal.sign(challenge, accounts[0], "");
              const token = `Bearer wbr.${challenge}.${responseSign}`;
              localStorage.setItem('WB_AUTH_TOKEN', token);
              document.cookie = `Authorization=${encodeURIComponent(token)}; path=/`;
              const options = {
                headers: new Headers({ Authorization: token }),
              };
              fetch(LOGIN_URL, options).then(async loginResponse2 => {
                if (loginResponse2.status === 200) {
                  let loginJson2 = await loginResponse2.json();
                  let getMeResponse = await fetch(GET_ME_URL + loginJson2.collectorId, options);
                  let getMeJson = await getMeResponse.json();
                  localStorage.setItem("WB_USER", JSON.stringify(getMeJson));
                  return successCb(getMeJson);
                } else if (loginResponse2.status === 403) {
                  window.location.href = meURL;
                }
              });
            } catch (error) {
              return throwError(errorCb, "Can't fetch current user", error);
            }
          }
        });
      } else {
        return throwError(errorCb, "Can't get user from Web3");
      }
    } catch (error) {
      return throwError(errorCb, "Can't fetch current user", error);
    }
  });
}

function signout() {
  localStorage.removeItem('WB_USER');
  localStorage.removeItem('WB_AUTH_TOKEN');
  document.cookie = 'Authorization=; path=/';
}

const WBkit = {
  signin,
  signout,
  getCurrentUser,
};

window.WBkit = WBkit;
