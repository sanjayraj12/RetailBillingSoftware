import React from 'react'
import './DisplayCategory.css'
import Category from "../Category/Category";



function DisplayCategory({selectedCategory,setSelectedCategory,categories}) {               //error in it
    return (
        <div className="row g-3" style={{width:"100%" ,margin:0} }>
            {categories.map(category => (
                <div key={category.categoryId} className="col-md-3 col-sm-6" style={{padding:'0 10px'}}>
                   <Category
    CategoryName={category.name}
    imgUrl={category.imgUrl}
    numberOfItems={category.items}
    bgColor={category.bgColor}

    // FIXED
    isSelected={selectedCategory?.categoryId === category.categoryId}

    // FIXED
    onClick={() => setSelectedCategory(category)}
/>


                </div>


            ))}
        </div>
    )
}

export default DisplayCategory
