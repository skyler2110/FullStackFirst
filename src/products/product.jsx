function Products() {
  const products = [
    {
      id: 1,
      name: "Classic Hoodie",
      price: 49.99,
      image:
        "https://cdn.pixabay.com/photo/2013/07/13/14/07/apparel-162180_960_720.png",
    },
    {
      id: 2,
      name: "Casual T-Shirt",
      price: 29.99,
      image:
        "https://cdn.pixabay.com/photo/2016/03/27/22/16/t-shirt-1283814_960_720.jpg",
    },
    {
      id: 3,
      name: "Modern Jacket",
      price: 89.99,
      image:
        "https://cdn.pixabay.com/photo/2014/08/26/21/48/jacket-427975_960_720.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 dark:text-white">
        Our Products
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover rounded-md"
            />

            <h2 className="mt-4 text-lg font-semibold dark:text-white">
              {product.name}
            </h2>

            <p className="text-gray-500 dark:text-gray-300">
              ${product.price}
            </p>

            <button className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
