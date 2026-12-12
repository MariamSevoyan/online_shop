import "./Loader.css";

function Loader() {
return (
<div className="loader-screen" role="status">

        <h1 className="loader-logo">
            HUDA BEAUTY
        </h1>

        <p className="loader-text">
            Loading your beauty...
        </p>

        <div className="loader-track">
            <div className="loader-progress"></div>
        </div>

    </div>
);
}

export default Loader;