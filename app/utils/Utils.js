export function isNumber(str) {
	return /^\+?\d+$/.test(str);
}



/*
* let s = document.createElement("script");
        s.id = "script-client";
        s.type = "text/javascript";
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/web3/1.6.1/web3.min.js";
        document.head.appendChild(s);

var web3 = new Web3(window.ethereum);
const transactionParameters = {
  gasPrice: '0x20000000000', // customizable by user during MetaMask confirmation.
  gas: '0x2710', // customizable by user during MetaMask confirmation.
  to: '0xd3820EB853f8Bb8087B9DFe16D375f02b22dCcA7', // Required except during contract publications.
  from: ethereum.selectedAddress, // must match user's active address.
  value: web3.utils.toHex(web3.utils.toWei("4","ether")), // Only required to send ether to the recipient from the initiating external account.
  data:
    '0x7f7465737432000000000000000000000000000000000000000000000000000000600057', // Optional, but used for defining smart contract creation and interaction.
};

// txHash is a hex string
// As with any RPC call, it may throw an error
ethereum.request({
  method: 'eth_sendTransaction',
  params: [transactionParameters],
});
*
*
*
* */