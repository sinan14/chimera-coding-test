import { useEffect, useRef, useState } from "react";

export default function People() {
  const searchRef = useRef(null);
  const [people, setPeople] = useState([]);
  const [searchText, setSearchTxt] = useState("");
  const [singleItem, setSingleItem] = useState({});

  const fetchPeople = async () => {
    try {
      const response = await fetch("https://swapi.info/api/people/");
      const result = await response.json();
      setPeople(result);
    } catch (error) {
      console.log("error in loading people", error);
    }
  };
  useEffect(() => {
    fetchPeople();
    return () => {
      if (searchRef.current) {
        clearTimeout(searchRef.current);
      }
    };
  }, []);
  const openDetails = (item) => {
    setSingleItem(item);
  };
  const onSearch = async (txt) => {
    setSearchTxt(txt.trim());
    const searchKey = txt.trim().toLowerCase();
    if (searchRef.current) {
      clearTimeout(searchRef.current);
    }
    searchRef.current = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://swapi.info/api/people/?search=${searchKey}`
        );
        const result = await response.json();
        setPeople(result);
      } catch (error) {}
    }, 300);
  };
  return (
    <div>
      <div>People</div>

      <div>
        <h2>Detailed view</h2>
        <div></div>
      </div>

      <div
        style={{
          display: "flex",
        }}
      >
        <h3>Search</h3>
        <input
          style={{
            height: "50px",
            width: "200px",
          }}
          type="text"
          value={searchText}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      {Object.keys(singleItem).length > 0 && (
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <h1>{singleItem.name}</h1>
            <p
              style={{
                height: "50px",
                width: "50px",
              }}
              onClick={() => {
                setSingleItem({});
              }}
            >
              Close (X)
            </p>
          </div>
          <div
            style={{
              marginTop: "2rem",
            }}
          ></div>
          {Object.keys(singleItem).map((key, i) => (
            <p key={key}>
              {key}: {JSON.stringify(singleItem[key])}
            </p>
          ))}
        </div>
      )}

      {people.length > 0 && Object.keys(singleItem).length < 1 && (
        <div>
          <ul>
            {people.map((item, index) => (
              <li key={item.name}>
                <span>{item.name}</span>
                {" ,"}
                <span>({item.gender})</span> {" ,"}
                <span onClick={() => openDetails(item)}>view details</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
