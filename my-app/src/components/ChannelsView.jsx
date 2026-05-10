import { useState } from "react";
import SubjectOnChannel from "./SubjectOnChannel";
import { useUser } from "../context/UserContext";

export default function ChannelsView({ subjects }) {
  const { user } = useUser();
  const [selectedChannel, setSelectedChannel] = useState(null);
  return (
    <div className="channels-main-div">
      <div className="channels-selection-view">
        {subjects.map((subject, index) => {
          if (user.role === "Teacher") {
            if (user.id === subject.teacher_id) {
              return (
                <button onClick={() => setSelectedChannel(subjects[index])}>
                  {subject.name}
                </button>
              );
            }
          } else {
            return (
              <button onClick={() => setSelectedChannel(subjects[index])}>
                {subject.name}
              </button>
            );
          }
        })}
      </div>
      {selectedChannel !== null && (
        <SubjectOnChannel subject={selectedChannel} />
      )}
    </div>
  );
}
