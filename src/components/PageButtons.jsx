import { Link } from "react-router-dom";

function PageButtons() {
    return (
        <div className="page-buttons">
            <Link to="/clothing" className="page-button">Clothing</Link>
            <Link to="/furniture" className="page-button">Furniture</Link>
            <Link to="/electronics" className="page-button">Electronics</Link>
            <Link to="/equipment" className="page-button">Equipment</Link>
        </div>
    );
}

export default PageButtons;


