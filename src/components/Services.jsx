import { FaCode, FaPaintBrush, FaChartLine } from "react-icons/fa";
import Card from "./Card";

function Services() {
  const services = [
    {
      title: "Web Development",
      description: "High-performance and scalable web applications tailored to your needs.",
      icon: <FaCode />,
    },
    {
      title: "UI/UX Design",
      description: "Clean, modern, and user-friendly designs for your brand.",
      icon: <FaPaintBrush />,
    },
    {
      title: "Digital Marketing",
      description: "Data-driven strategies to grow your online presence.",
      icon: <FaChartLine />,
    },
  ];

  return (
    <section className="bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services