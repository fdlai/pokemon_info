import { useLocation } from "react-router-dom";
import "../blocks/InfoDisplay.css";
import { useEffect, useState } from "react";

export default function InfoDisplay() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  console.log(...queryParams.values());
  const [data, setData] = useState({});

  const keyName = [...queryParams.keys()][0];
  const valueName = [...queryParams.values()][0];

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/${keyName}/${valueName}`)
      .then((res) => {
        if (res.ok) {
          return res.json();
        }
        return Promise.reject(res.status);
      })
      .then((apiData) => {
        setData(apiData);
        console.log(apiData);
      })
      .catch((err) => {
        console.error(err);
        alert("Could not get data");
      });
  }, [location.search]);

  return (
    <div className="info">
      <h2>
        {keyName}: {valueName}
      </h2>
      <div className="info__list-container">
        <ul className="info__keys">
          {Object.keys(data).map((keyname, index) => {
            return (
              <li key={index} className="info__list-item">
                {keyname}
              </li>
            );
          })}
        </ul>
        <ul className="info__values">
          {Object.values(data).map((valuename, index) => {
            return (
              <li
                key={index}
                className="info__list-item info__list-item_type_values"
              >
                {typeof valuename !== "object" ? valuename?.toString() : "n/a"}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
