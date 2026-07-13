import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faPhoneSlash } from "@fortawesome/free-solid-svg-icons";

const CallAndEndButton = ({ onClick, isCalling }) => {
    return (
        <button
            onClick={onClick}
            className={`call-button flex items-center gap-3 px-3 py-3 rounded-full cursor-pointer transition-all duration-300 ${
                isCalling ? "btn-end" : "btn-call"
            }`}
        >
            <span className="inline-flex bg-black/15 rounded-full w-11 h-11 items-center justify-center shrink-0">
                <FontAwesomeIcon
                    className="icon"
                    icon={isCalling ? faPhoneSlash : faPhone}
                    size="lg"
                    style={{ color: isCalling ? "#fff" : "#020201" }}
                />
            </span>
            <span className="inline-block pe-3 font-semibold text-sm sm:text-base">
                {isCalling ? "End call" : "Start call"}
            </span>
        </button>
    );
};

export default CallAndEndButton;
