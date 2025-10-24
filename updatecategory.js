let data = [
   {
    "toyId": 1,
    "toyName": "Lego Classic Bricks",
    "sellerName": "Toys R Us Local",
    "sellerEmail": "contact@toysruslocal.com",
    "price": 49.99,
    "rating": 4.7,
    "availableQuantity": 75,
    "description": "A timeless set of colorful Lego bricks that encourages creativity and problem-solving. Kids can build anything they imagine, from houses to vehicles. Perfect for developing spatial awareness, hand-eye coordination, and fine motor skills. Includes multiple shapes and colors to inspire open-ended play. Compatible with other LEGO sets, allowing endless expansion. Ideal for group play or solo building sessions.",
    "pictureURL": "https://i.ibb.co.com/Kc9R296D/LEGO-Parts-3001-10pcs-2x4-Choose-Color-Bricks-e-Bay.jpg",
    "subCategory": "Building Blocks",
    "category_id": 1
  },
  {
    "toyId": 2,
    "toyName": "Mega Bloks First Builders",
    "sellerName": "FunZone Toys",
    "sellerEmail": "info@funzonetoys.com",
    "price": 29.99,
    "rating": 4.5,
    "availableQuantity": 120,
    "description": "Large, colorful blocks perfect for toddlers. Promotes motor skills and imaginative play. Designed for little hands, easy to stack and pull apart safely. Helps children learn colors, shapes, and patterns while having fun. Durable and safe for everyday play, with non-toxic materials. Encourages cooperative play and sharing when used with siblings or friends.",
    "pictureURL": "https://i.ibb.co.com/JW8gSQFf/6139479f5795f71cfa048aeb591e6bd3.png",
    "subCategory": "Building Blocks",
    "category_id": 1
  },
  {
    "toyId": 3,
    "toyName": "Play-Doh Fun Set",
    "sellerName": "Creative Kids Store",
    "sellerEmail": "support@creativekids.com",
    "price": 19.99,
    "rating": 4.6,
    "availableQuantity": 200,
    "description": "A fun Play-Doh set with multiple colors. Encourages creativity and fine motor skills in children. Includes tools for cutting, molding, and shaping fun designs. Great for sensory play and imaginative expression. Helps kids explore textures while developing hand strength and coordination. Perfect for home, school, or creative group activities.",
    "pictureURL": "https://i.ibb.co.com/Hf5GM0hB/Play-Doh-Little-Chef-Starter-Set.jpg",
    "subCategory": "Arts & Crafts",
    "category_id": 2
  }
]
const updatedData = data.map(item => 
  item.category_id !== 0
    ? { ...item, category_id: item.category_id + 1 }
    : item
);

const jsonString = JSON.stringify(updatedData, null, 2);
console.log(jsonString);