
import {
  FaBullhorn,
  FaShareAlt,
  FaCode,
  FaLightbulb,
  FaChartLine,
  FaLaptopCode
} from "react-icons/fa";

import Reveal from "./Reveal";
import "./Statusbar.css";

function Statusbar() {

  const services = [
    {
      name: "Digital Marketing",
      icon: <FaBullhorn />
    },
    {
      name: "Social Media Marketing",
      icon: <FaShareAlt />
    },
    {
      name: "Web Development",
      icon: <FaCode />
    },
    {
      name: "Creative Strategy",
      icon: <FaLightbulb />
    },
    {
      name: "Brand Growth",
      icon: <FaChartLine />
    },
    {
      name: "Business Solutions",
      icon: <FaLaptopCode />
    }
  ];

  return (
    <Reveal direction="up" delay={100} duration={900}>
      <section className="statusbar">

        <div className="statusbar-track">

          {[...services, ...services].map((service, index) => (

            <div className="statusbar-item" key={index}>

              <span className="statusbar-icon">
                {service.icon}
              </span>

              <h3>{service.name}</h3>

            </div>

          ))}

        </div>

      </section>
    </Reveal>
  );
}

export default Statusbar;
