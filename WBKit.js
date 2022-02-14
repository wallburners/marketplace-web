const LOGIN_URL = "https://int.wallburners.art/api/v2/login";
const GET_ME_URL = "https://int.wallburners.art/api/v2/collector/";

function loadWeb3(callback) {
  const existingScript = document.getElementById("web3script");
  if (!existingScript) {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/web3/1.7.0/web3.min.js";
    script.id = "Web3";
    document.body.appendChild(script);
    script.onload = () => {
      if (callback) {
        callback();
      }
    };
  }
  if (existingScript && callback) {
    callback();
  }
}

if (!window.ethereum) {
  console.error("MetaMask is not installed");
}

function getCurrentUser(successCb, errorCb) {
  if (!window.ethereum) {
    return console.error("MetaMask is not installed");
  }
  loadWeb3(async function () {
    console.debug("Web3 loaded");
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
              const options = {
                headers: new Headers({ Authorization: token }),
              };
              fetch(LOGIN_URL, options).then(async loginResponse2 => {
                if (loginResponse2.status === 200) {
                  let loginJson2 = await loginResponse2.json();
                  let getMeResponse = await fetch(GET_ME_URL + loginJson2.collectorId, options);
                  let getMeJson = await getMeResponse.json();
                  successCb(getMeJson);
                }
              });
            } catch (error) {
              errorCb({ message: "Can't fetch current user", error });
            }
          }
        });
      } else {
        errorCb("Can't fetch current user");
      }
    } catch (error) {
      errorCb({ message: "Can't fetch current user", error });
    }
  });
}
const WBkit = {
  getCurrentUser,
};

window.WBkit = WBkit;
