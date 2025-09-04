function Technology() {
  const techData = [
    {
      title: 'Quantum Computing',
      img: 'https://www.technewsworld.com/wp-content/uploads/sites/3/2024/06/cybersecurity-digital-padlock.jpg',
      desc: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for  will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).'
    },
    {
      title: 'AI-Driven Cloud',
      img: 'https://www.technewsworld.com/wp-content/uploads/sites/3/2024/12/ai-brain-1.jpg',
      desc: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for  will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).'
    },
  ];

  return (
    <div className="technology-container">
      <h1 className="tech-heading">Emerging Technologies in Computing</h1>
      <div className="tech-grid">
        {techData.map((item, index) => (
          <div key={index} className="tech-card">
            <img src={item.img} alt={item.title} className="tech-image" />
            <div className="tech-content">
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Technology;
