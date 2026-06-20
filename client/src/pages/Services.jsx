import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Services() {
const navigate = useNavigate();

const services = [
{
title: "Food Catering - Silver",
image:
"https://images.unsplash.com/photo-1555244162-803834f70033?w=800",
price: "₹50,000",
description:
"Buffet for up to 100 guests with vegetarian and non-vegetarian options."
},
{
title: "Food Catering - Gold",
image:
"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
price: "₹1,00,000",
description:
"Premium buffet, desserts, live counters, and welcome drinks."
},
{
title: "Stage Decoration - Premium",
image:
"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800",
price: "₹80,000",
description:
"Elegant floral decorations, lighting, and luxury stage setup."
},
{
title: "Luxury Wedding Decoration",
image:
"https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800",
price: "₹1,50,000",
description:
"Royal wedding theme with premium flowers and designer décor."
},
{
title: "Photography Package",
image:
"https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800",
price: "₹25,000",
description:
"Professional photographers with edited digital album."
},
{
title: "Cinematic Videography",
image:
"https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800",
price: "₹90,000",
description:
"4K cinematic wedding and event video production."
},
{
title: "Birthday Party Package",
image:
"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800",
price: "₹40,000",
description:
"Decoration, cake table, lighting, and entertainment setup."
},
{
title: "Corporate Event Package",
image:
"https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
price: "₹1,20,000",
description:
"Professional corporate event planning with branding and stage management."
}
];

return (
<> <Navbar />


  <div className="container py-5">
    <h1 className="text-center mb-5">
      Our Premium Event Services
    </h1>

    <div className="row">
      {services.map((service, index) => (
        <div className="col-md-6 col-lg-4 mb-4" key={index}>
          <div className="card shadow h-100">

            <img
              src={service.image}
              alt={service.title}
              className="card-img-top"
              style={{
                height: "250px",
                objectFit: "cover"
              }}
            />

            <div className="card-body">
              <h5 className="card-title">
                {service.title}
              </h5>

              <p className="card-text">
                {service.description}
              </p>

              <h4 className="text-primary">
                {service.price}
              </h4>

              <button
                className="btn btn-warning w-100"
                onClick={() => navigate("/booking")}
              >
                Book Now
              </button>

            </div>

          </div>
        </div>
      ))}
    </div>
  </div>
</>


);
}

export default Services;
