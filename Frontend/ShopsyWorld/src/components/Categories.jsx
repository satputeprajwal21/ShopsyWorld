import React from 'react';
const categories = [
    { name: 'Electronics', color: 'primary' },
    { name: 'Fashion', color: 'danger' },
    { name: 'Home & Kitchen', color: 'success' },
    { name: 'Accessories', color: 'warning' }
];

function Categories() {
    return (
        <div className="container my-5">
            <h2 className="text-center fw-bold mb-4">
                Shop By Category
            </h2>

            <div className="row g-4">
                {categories.map((category, index) => (
                    <div className="col-6 col-md-3" key={index}>
                        <div className="card text-center shadow-sm p-4 h-100">
                            <div className="display-3">
                                {category.icon}
                            </div>
                            

                            <h5 className="mt-3 fw-bold">
                                {category.name}
                            </h5>
                            

                            <button className={`btn btn-outline-${category.color} mt-2`}>
                                Explore
                            </button>

                        </div>
                            <br/>

                    </div>
                ))}
            </div>
        </div>
    );
}

export default Categories;
