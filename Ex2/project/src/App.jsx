import "./App.css";

function App() {
  const birds = [
    {
      id: 1,
      name: "Parrot",
      price: "₹3,500",
      image: "https://supertails.com/cdn/shop/articles/indian-parrot_905855fc-e32a-444b-9965-203d5ab678c6.jpg?v=1742204056"
    },
    {
      id: 2,
      name: "Love Bird",
      price: "₹2,200",
      image: "https://oshiprint.in/image/cache/catalog/poster/new/mqp1456-1100x733.jpeg.webp"
    },
    {
      id: 3,
      name: "Canary",
      price: "₹1,800",
      image: "https://haiths.com/cdn/shop/articles/canary-care-and-breeding-guide-488198.jpg?v=1747128656"
    },
    {
      id: 4,
      name: "Cockatiel",
      price: "₹4,200",
      image: "https://www.shutterstock.com/image-photo/beautiful-photo-bird-ornithologyfunny-parrotcockatiel-260nw-2304771415.jpg"
    },
    {
      id: 5,
      name: "Finch",
      price: "₹1,200",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShKNdYCtCWgF1s-LkhZKCQ7TrO89x0RPRi6FtPKBnBzw&s=10"
    },
    {
      id: 6,
      name: "Macaw",
      price: "₹18,000",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjQoLIPBh6Cth-qihwbA_d9aUGiwH5m9B9ytYNDBPGrg&s=10"
    }
  ];

  return (
    <div>
      <header className="header">
        <h1>🦜 Bird Paradise</h1>
        <p>Find Your Perfect Feathered Friend</p>
      </header>

      <div className="container">
        {birds.map((bird) => (
          <div className="card" key={bird.id}>
            <img src={bird.image} alt={bird.name} />
            <h2>{bird.name}</h2>
            <h3>{bird.price}</h3>
            <button>Buy Now</button>
          </div>
        ))}
      </div>

      <footer>
        <p>© 2026 Bird Paradise | Happy Bird Shopping</p>
      </footer>
    </div>
  );
}

export default App;