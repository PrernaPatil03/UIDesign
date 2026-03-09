
import React from "react";
import "./FeaturedDevelopers.css";

const developers = [
  {
    name: "Landmark Africa Group",
    est: "Estb. 1997",
    projects: "Projects: 11",
    desc: "Nigeria’s top developers with luxury residential and best in commercial estates.",
    properties: [
      {
        title: "Pinnock Beach Estate",
        location: "Ajah, Lekki Lagos",
        price: "₦21M - ₦85M",
        img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994"
      },
      {
        title: "Metro Gardens",
        location: "Ajah, Lekki Lagos",
        price: "₦21M - ₦85M",
        img: "https://images.unsplash.com/photo-1507089947367-19c1da9775ae"
      }
    ]
  },
  {
    name: "UACN Property Development",
    est: "Estb. 1990",
    projects: "Projects: 30+",
    desc: "Known for luxury residential and commercial real estate developments.",
    properties: [
      {
        title: "Landmark Village",
        location: "Ajah, Lekki Lagos",
        price: "₦21M - ₦85M",
        img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
      },
      {
        title: "Beach Estate",
        location: "Ajah, Lekki Lagos",
        price: "₦21M - ₦85M",
        img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
      }
    ]
  },
  {
    name: "Mixta Africa",
    est: "Estb. 1997",
    projects: "Projects: 9+",
    desc: "Top developers with luxury residential and commercial estates.",
    properties: [
      {
        title: "Pinnock Beach Estate",
        location: "Ajah, Lekki Lagos",
        price: "₦21M - ₦85M",
        img: "https://images.unsplash.com/photo-1507089947367-19c1da9775ae"
      },
      {
        title: "Metro Gardens",
        location: "Ajah, Lekki Lagos",
        price: "₦21M - ₦85M",
        img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994"
      }
    ]
  }
];


 export default function FeaturedDevelopers() {
  return (
    <section className="featured">
      <div className="featured-header">
        <div>
          <h2>
            Featured <span>Developers</span> in Lagos
          </h2>
          <p>Prominent real-estate builders you can trust.</p>
        </div>

        <button className="view-btn">View All →</button>
      </div>

      <div className="cards">
        {developers.map((dev, index) => (
          <div className="card" key={index}>
            <div className="card-header">

              <h3>{dev.name}</h3>
              <p>{dev.est}</p>
              <p>{dev.projects}</p>
            </div>

            <p className="desc">{dev.desc}</p>

            <div className="property-grid">
              {dev.properties.map((p, i) => (
                <div className="property" key={i}>
                  <img src={p.img} alt="" />
                  <div className="property-info">
                    <h4>{p.title}</h4>
                    <p>{p.location}</p>
                    <span>{p.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
