class EditionService {
  getPriceRange(edition) {
    if (edition.burns?.length) {
      if (edition.burns.length == 1) {
        return edition.burns[0].pricetag;
      }
      let burns = [...edition.burns].filter(burn => burn.status === "for-sale");
      if (!burns.length) {
        return "Indisponible";
      }
      burns?.sort((a, b) => a.price - b.price);
      console.log(burns);
      let firstBurn = burns[0];
      let lastBurn = burns[burns.length - 1];

      if (firstBurn.price === lastBurn.price) {
        return firstBurn.pricetag;
      }
      return `${firstBurn.pricetag} - ${lastBurn.pricetag} `;
    }
  }

  getAvailability(edition) {
    if (edition.left === 0) {
      return "0";
    }
    return edition.left.toLocaleString({ minimumIntegerDigits: 2 });
  }
}

export default new EditionService();
