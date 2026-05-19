export default function App() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f3f3f3",
        margin: 0,
        padding: 0,
      }}
    >
      {/* HEADER */}
      <div
        style={{
          backgroundColor: "#5c76c9",
          color: "white",
          textAlign: "center",
          padding: "60px 20px",
        }}
      >
        <h1
          style={{
            fontSize: "55px",
            marginBottom: "10px",
          }}
        >
          Deepika G K
        </h1>

        <h2
          style={{
            fontWeight: "normal",
            marginBottom: "20px",
          }}
        >
          Dance Fitness Trainer | Mysuru
        </h2>

        <p style={{ fontSize: "20px" }}>
          📞 6364796720 | ✉️ deepikadeepika5301@gmail.com
        </p>
      </div>

      {/* MAIN CARD */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "40px auto",
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "50px",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        {/* Career Objective */}
        <div style={{ marginBottom: "50px" }}>
          <h2
            style={{
              color: "#5c76c9",
              borderBottom: "2px solid #5c76c9",
              paddingBottom: "10px",
            }}
          >
            Career Objective
          </h2>

          <p
            style={{
              fontSize: "20px",
              lineHeight: "1.8",
              marginTop: "20px",
              textAlign: "left",
            }}
          >
            Energetic and passionate dance fitness enthusiast with previous
            experience teaching dance classes and strong interest in leading
            engaging fitness sessions. Skilled in Bollywood, Kannada, and
            high-energy dance fitness routines.
          </p>
        </div>

        {/* Skills */}
        <div style={{ marginBottom: "50px" }}>
          <h2
            style={{
              color: "#5c76c9",
              borderBottom: "2px solid #5c76c9",
              paddingBottom: "10px",
            }}
          >
            Fitness Skills
          </h2>

          <ul
            style={{
              marginTop: "20px",
              paddingLeft: "30px",
              fontSize: "20px",
              lineHeight: "2",
              textAlign: "left",
            }}
          >
            <li>Dance Fitness Training</li>
            <li>Bollywood Choreography</li>
            <li>Kannada Dance Mixes</li>
            <li>Group Handling</li>
            <li>Playlist Planning</li>
            <li>Beginner-Friendly Sessions</li>
            <li>Crowd Engagement</li>
          </ul>
        </div>

        {/* Experience */}
        <div style={{ marginBottom: "50px" }}>
          <h2
            style={{
              color: "#5c76c9",
              borderBottom: "2px solid #5c76c9",
              paddingBottom: "10px",
            }}
          >
            Experience
          </h2>

          <ul
            style={{
              marginTop: "20px",
              paddingLeft: "30px",
              fontSize: "20px",
              lineHeight: "2",
              textAlign: "left",
            }}
          >
            <li>
              Previously taught dance classes for students and small groups
            </li>

            <li>
              Conducted dance fitness and Zumba-style demo sessions
            </li>

            <li>
              Comfortable handling Bollywood, Kannada, and energetic workout
              routines
            </li>

            <li>
              Interested in leading regular dance fitness batches
            </li>
          </ul>
        </div>

        {/* Certifications */}
        <div style={{ marginBottom: "20px" }}>
          <h2
            style={{
              color: "#5c76c9",
              borderBottom: "2px solid #5c76c9",
              paddingBottom: "10px",
            }}
          >
            Certifications
          </h2>

          <ul
            style={{
              marginTop: "20px",
              paddingLeft: "30px",
              fontSize: "20px",
              lineHeight: "2",
              textAlign: "left",
            }}
          >
            <li>Dance Training Experience</li>
            <li>Group Choreography</li>
            <li>Fitness Session Planning</li>
          </ul>
        </div>
      </div>

      {/* FOOTER */}
      <div
        style={{
          backgroundColor: "#5c76c9",
          textAlign: "center",
          padding: "40px",
        }}
      >
        <a
          href="https://wa.me/916364796720?text=Hi%20Deepika,%20I%20visited%20your%20portfolio%20website."
          target="_blank"
          rel="noopener noreferrer"
        >
          <button
            style={{
              backgroundColor: "white",
              border: "none",
              padding: "15px 40px",
              borderRadius: "30px",
              fontSize: "18px",
              cursor: "pointer",
              color: "#5c76c9",
              fontWeight: "bold",
            }}
          >
            Contact Me
          </button>
        </a>
      </div>
    </div>
  );
}