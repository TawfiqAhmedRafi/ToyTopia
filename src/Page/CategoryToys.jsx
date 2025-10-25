import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Toycard from "../Components/HomeLayout/Toycard";

const CategoryToys = () => {
  const { id } = useParams();

  const data = useLoaderData();
  const [categoryToys, setCategoryToys] = useState([]);
   
  useEffect(() => {
    if (id == "0") {
      setCategoryToys(data);
      return;
    } else if(id == "1"){
      const filteredToys = data.filter((toys)=>toys.popularity=="yes");
      setCategoryToys(filteredToys)
      return
    }
    else {
      const filteredToys = data.filter((toys) => toys.category_id == id);

      setCategoryToys(filteredToys);
      console.log(filteredToys)
    }
  }, [data, id]);


  return (
  <div>
    <h2 className="font-bold mb-5 text-center"> Total <span className="text-secondary">{categoryToys.length}
        </span> found </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {categoryToys.map((toys)=>(
                <Toycard key={toys.toyId} toys={toys}  ></Toycard>
            ))}
        </div>

  </div>);

};

export default CategoryToys;
//console.log(data);
