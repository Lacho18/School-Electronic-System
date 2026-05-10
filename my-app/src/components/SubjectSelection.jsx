import { useState, useEffect } from "react";
import axios from "axios";

export default function SubjectSelection({ addSubject, removeSubject }) {
  const [numberOfSubjects, setNumberOfSubjects] = useState([1]);
  const [selectedSubjects, setSelectedSubjects] = useState([null]);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [everySubject, setEverySubject] = useState([]);

  useEffect(() => {
    async function getAllSubjectsData() {
      try {
        const response = await axios.get("http://localhost:8000/subjects", {
          params: { selection: "*" },
        });
        setEverySubject(response.data.subjectsData);
      } catch (err) {
        console.error(err);
      }
    }

    getAllSubjectsData();
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === "") {
      setSuggestions([]);
    } else {
      const filtered = everySubject.filter((subject) =>
        subject.name.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    }
  };

  const handleSelect = (name, indexOfSubject) => {
    setQuery(name);
    setSuggestions([]);

    const selectedSubject = everySubject.find(
      (subject) => subject.name === name
    );

    addSubject(selectedSubject.id);

    setSelectedSubjects((oldValue) => {
      const newValue = [...oldValue];
      newValue[indexOfSubject] = selectedSubject;

      return newValue;
    });
  };

  function addSubjectHandler() {
    if (numberOfSubjects.length < 6) {
      setNumberOfSubjects((oldValue) => {
        const newValue = [...oldValue, 1];

        return newValue;
      });

      setSelectedSubjects((oldValue) => {
        const newValue = [...oldValue, null];

        return newValue;
      });
    }
  }

  function removeSubjectHandler(removedIndex) {
    setNumberOfSubjects((oldValue) => {
      const newValue = oldValue.filter((_, index) => index !== removedIndex);
      return newValue;
    });

    setSelectedSubjects((oldValue) => {
      const newValue = oldValue.filter((_, index) => index !== removedIndex);
      return newValue;
    });

    removeSubject(removedIndex);
  }

  return (
    <div>
      {numberOfSubjects.map((_, indexOfSubject) => {
        console.log(numberOfSubjects.length);

        if (selectedSubjects[indexOfSubject] === null) {
          return (
            <div
              style={{
                position: "relative",
                width: "250px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              <input
                type="text"
                placeholder="Type course name..."
                value={query}
                onChange={handleChange}
                style={{ width: "100%", padding: "8px" }}
              />
              {suggestions.length > 0 && (
                <ul>
                  {suggestions.map((subject, index) => (
                    <li
                      key={index}
                      onClick={() => handleSelect(subject.name, indexOfSubject)}
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      {subject.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        } else {
          return (
            <div>
              <div className="subject-selection-view">
                <p>Subject:</p>
                <p style={{ fontWeight: "bold" }}>
                  {selectedSubjects[indexOfSubject].name}
                </p>
                <p>Teacher:</p>
                <p style={{ fontWeight: "bold" }}>
                  {selectedSubjects[indexOfSubject].teacherName}
                </p>
                <p>
                  Hours:{" "}
                  <span style={{ fontWeight: "bold" }}>
                    {selectedSubjects[indexOfSubject].hours}
                  </span>
                </p>
                <p
                  className="remove-subject-button"
                  onClick={() => removeSubjectHandler(indexOfSubject)}
                >
                  X
                </p>
              </div>
            </div>
          );
        }
      })}
      <div>
        <button className="add-subject-button" onClick={addSubjectHandler}>
          +
        </button>
      </div>
    </div>
  );
}
