
// import React from "react";
// import articleImage1 from "../assets/images/articleImage1.png"; // Replace with actual image path
// import articleImage2 from "../assets/images/articleImage2.png"; // Replace with actual image path

// const ArticlesSection = () => {
//   const articles = [
//     {
//       title: "The Lost Era of Venture Capital and the Birth of the Venture Catalyst",
//       description:
//         "Exploring the transition from traditional venture capital to a more dynamic and collaborative approach in Africa.",
//       link: "https://medium.com/dream-of-a-new-nigeria/the-lost-era-of-venture-capital-and-the-birth-of-the-venture-catalyst-1b7ed8b7164b",
//       image: articleImage1,
//     },
//     {
//       title: "Peaks and Valleys: The Year in View for African Deals",
//       description:
//         "A detailed review of the highs and lows in African deal-making, with insights for the future.",
//       link: "https://mydeeds.medium.com/peaks-and-valleys-the-year-in-view-for-african-deals-c02e845cbc71",
//       image: articleImage2,
//     },
//     // Add more articles here as needed
//   ];

//   return (
//     <section id="articles" className="py-20 bg-gray-100">
//       <div className="text-center mb-12">
//         <h2 className="text-4xl font-extrabold text-gray-800">Latest Articles</h2>
//         <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
//           Stay informed with our latest insights and stories about venture capital, trade, and global markets.
//         </p>
//       </div>

//       <div className="flex overflow-x-auto space-x-8 px-4 md:px-10 lg:justify-center">
//         {articles.map((article, index) => (
//           <div
//             key={index}
//             className="min-w-[250px] max-w-[500px] flex-shrink-0 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
//           >
//             {/* Article Image */}
//             <img
//               src={article.image}
//               alt={article.title}
//               className="h-36 w-full object-cover rounded-t-lg"
//             />
//             {/* Article Details */}
//             <div className="p-4">
//               <h3 className="text-lg font-semibold text-gray-800">{article.title}</h3>
//               <p className="text-sm text-gray-600 mt-2">{article.description}</p>
//               <a
//                 href={article.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-block mt-4 text-blue-500 hover:underline font-medium"
//               >
//                 Read More
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ArticlesSection;

import React from "react";
import articleImage1 from "../assets/images/articleImage1.png";
import articleImage2 from "../assets/images/articleImage2.png";
import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs"; // For scroll indicators
import { useRef } from 'react';


const ArticlesSection = () => {
  const articles = [
    {
      title: "The Lost Era of Venture Capital and the Birth of the Venture Catalyst",
      description:
        "Exploring the transition from traditional venture capital to a more dynamic and collaborative approach in Africa.",
      link: "https://medium.com/dream-of-a-new-nigeria/the-lost-era-of-venture-capital-and-the-birth-of-the-venture-catalyst-1b7ed8b7164b",
      image: articleImage1,
    },
    {
      title: "Peaks and Valleys: The Year in View for African Deals",
      description:
        "A detailed review of the highs and lows in African deal-making, with insights for the future.",
      link: "https://mydeeds.medium.com/peaks-and-valleys-the-year-in-view-for-african-deals-c02e845cbc71",
      image: articleImage2,
    },
    // Add more articles here as needed
  ];

    const sectionVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
    };

    const articleVariants = {
        hidden: { opacity: 0, x: 100 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

     const scrollRef = useRef(null);

    const handleScroll = (scrollAmount) => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft += scrollAmount;
      }
  };
  return (
    <motion.section
        id="articles"
        className="py-20 bg-gray-50 relative overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
    >
      <div className="text-center mb-12 px-6">
        <h2 className="text-4xl font-extrabold text-gray-900 relative before:content-[''] before:block before:absolute before:-bottom-2 before:left-1/2 before:-translate-x-1/2 before:w-24 before:h-1 before:bg-blue-500">
            Latest Articles
        </h2>
        <p className="mt-4 text-gray-700 max-w-2xl mx-auto leading-relaxed">
          Stay informed with our latest insights and stories about venture capital, trade, and global markets.
        </p>
      </div>

        <div className="relative flex overflow-x-auto space-x-8 px-6 md:px-10 lg:px-20 pb-6" ref={scrollRef}>
        {articles.map((article, index) => (
          <motion.div
            key={index}
            className="min-w-[300px] max-w-[450px] flex-shrink-0 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 "
            variants={articleVariants}
          >
            {/* Article Image */}
            <div className="relative">
            <img
              src={article.image}
              alt={article.title}
              className="h-40 w-full object-cover rounded-t-2xl"
            />
              <div className="absolute inset-0 bg-black opacity-20 rounded-t-2xl"></div>
              </div>
            {/* Article Details */}
              <div className="p-6 flex flex-col h-auto">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{article.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-grow mb-4">{article.description}</p>
                <a
                    href={article.link}
                  target="_blank"
                    rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center text-blue-500 hover:text-blue-600 transition-colors font-medium"
              >
                Read More <BsArrowRight className="ml-1"/>
                  </a>
            </div>
          </motion.div>
        ))}
         </div>

      {/* Scroll Indicator Buttons */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center space-x-4 mt-4">
            <button
                onClick={() => handleScroll(-300)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full p-2 focus:outline-none transition-colors"
            >
              <BsArrowRight className="rotate-180"/>
            </button>
            <button
                onClick={() => handleScroll(300)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full p-2 focus:outline-none transition-colors"
            >
                <BsArrowRight />
            </button>
            </div>
    </motion.section>
  );
};

export default ArticlesSection;
