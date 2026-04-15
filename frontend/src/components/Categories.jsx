import { categories } from "../data";
import CategoryItem from "./CategoryItem";
import "./Categories.css";

export default function Categories() {
    return (
        <div className="categoriesContainer">
            {categories.map((item) => (
                <CategoryItem item={item} key={item.id} />
            ))}
        </div>
    );
}
