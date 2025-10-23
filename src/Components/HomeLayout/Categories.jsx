import React, { use, useState } from "react";
import { NavLink } from "react-router";
const categoryPromise = fetch("/category.json").then((res) => res.json());
const Categories = () => {
  const categories = use(categoryPromise);
  console.log(categories);
   const [activeId, setActiveId] = useState(null);
   
  return (
    <div>
      <h2 className="font-semibold text-center text-[16px]">Toy Categories ({categories.length})</h2>
      <div className="grid grid-cols-3 md:grid-cols-1 mt-5 gap-3">
        {categories.map((category) => (
          <NavLink
          onClick={()=>setActiveId(category.categoryId)}
            key={category.categoryId}
            className={`btn bg-base-100 border-0 font-medium text-[14px] transition-all duration-200
            ${
              activeId === category.categoryId
                ? "bg-primary text-white"
                : "text-accent hover:bg-base-200"
            }`}
            to={`/category/${category.id}`}
          >
            {category.categoryName}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
