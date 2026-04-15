import "./CategoryItem.css";
import { Link } from "react-router-dom";

export default function CategoryItem({ item }) {
    return (
        <div className="categoryItemContainer">
            <Link to={`/products/${item.cat}`}>
                <img src={item.img} alt="" className="categoryImage" />
                <div className="categoryInfo">
                    <h1 className="categoryTitle">{item.title}</h1>
                    <button className="categoryButton">SHOP NOW</button>
                </div>
            </Link>
        </div>
    );
}
