import { FaDesktop, FaTabletAlt, FaMobileAlt } from "react-icons/fa";

function DevicePreview({ setDevice }) {
  return (
    <div className="device-switcher-bar">

      <div className="switcher-buttons">
        <button onClick={() => setDevice("desktop")}>
          <FaDesktop />
        </button>

        <button onClick={() => setDevice("tablet")}>
          <FaTabletAlt />
        </button>

        <button onClick={() => setDevice("mobile")}>
          <FaMobileAlt />
        </button>
      </div>

    </div>
  );
}

export default DevicePreview;