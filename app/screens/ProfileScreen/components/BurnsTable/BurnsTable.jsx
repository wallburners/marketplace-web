import { Text } from "app/components";
import { useEffect, useState } from "react";
import { userService } from "app/services";

export default function BurnsTable() {
  const [burnsList, setBurnsList] = useState();

  useEffect(() => {
    (async function () {
      let burns = await userService.getMeBurns();
      setBurnsList(burns);
      console.log(burns);
    })();
  }, []);

  return (
    <>
      <Text type="h4">Mes burns</Text>
      <Text type="h4">Mes burns en vente</Text>
      <table>
        <thead>
          <th>Oeuvres</th>
          <th>Artiste(s)</th>
          <th>Prix d'achat</th>
          <th>Prix de vente</th>
          <th>Date de mise en vente</th>
          <th>Actions</th>
        </thead>
        <tbody></tbody>
      </table>
    </>
  );
}
