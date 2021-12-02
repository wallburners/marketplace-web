class UserService {
  isMetaMaskInstalled() {
    if (typeof window.ethereum !== "undefined") {
      if (window.ethereum.isMetaMask === true) {
        return true;
      }
    }
    return false;
  }

  login() {}
}

export default new UserService();
